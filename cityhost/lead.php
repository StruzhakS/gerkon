<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function clean($value, int $maxLength): string
{
    if (!is_string($value)) {
        return '';
    }
    return mb_substr(trim($value), 0, $maxLength, 'UTF-8');
}

function escape(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Метод не підтримується.']);
}

$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? '');
$host = $_SERVER['HTTP_HOST'] ?? '';
$originHost = is_array($origin) ? ($origin['host'] ?? '') : '';
if (is_array($origin) && isset($origin['port'])) {
    $originHost .= ':' . $origin['port'];
}
if (!$originHost || strcasecmp($originHost, $host) !== 0 || !in_array($origin['scheme'] ?? '', ['http', 'https'], true)) {
    respond(403, ['error' => 'Запит відхилено.']);
}
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    respond(415, ['error' => 'Очікується JSON.']);
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 8192) {
    respond(413, ['error' => 'Форма завелика.']);
}
$body = file_get_contents('php://input', false, null, 0, 8193);
if ($body === false || strlen($body) > 8192) {
    respond(413, ['error' => 'Форма завелика.']);
}
$payload = json_decode($body, true);
if (!is_array($payload) || json_last_error() !== JSON_ERROR_NONE) {
    respond(400, ['error' => 'Не вдалося прочитати заявку.']);
}

if (!function_exists('mb_substr') || !function_exists('curl_init')) {
    error_log('Lead form requires the PHP mbstring and curl extensions.');
    respond(503, ['error' => 'Форма тимчасово недоступна. Зателефонуйте нам.']);
}

$name = clean($payload['name'] ?? '', 80);
$phone = preg_replace('/[\s()-]/', '', clean($payload['phone'] ?? '', 24));
$oblast = clean($payload['oblast'] ?? '', 100);
$settlement = clean($payload['settlement'] ?? '', 100);
$regionsText = file_get_contents(__DIR__ . '/settlements.json');
if ($regionsText === false) {
    error_log('Lead form settlement data is unavailable.');
    respond(503, ['error' => 'Форма тимчасово недоступна. Зателефонуйте нам.']);
}
$regions = json_decode($regionsText, true);
if (!is_array($regions) || json_last_error() !== JSON_ERROR_NONE) {
    error_log('Lead form settlement data is invalid.');
    respond(503, ['error' => 'Форма тимчасово недоступна. Зателефонуйте нам.']);
}
$locationIsValid = $oblast === '';
foreach ($regions as $region) {
    if (($region['name'] ?? '') === $oblast && in_array($settlement, $region['settlements'] ?? [], true)) {
        $locationIsValid = true;
        break;
    }
}
if ($name === '' || !is_string($phone) || !preg_match('/^(\+?380|0)\d{9}$/', $phone) || !$locationIsValid) {
    respond(400, ['error' => 'Перевірте ім’я, український номер телефону та населений пункт.']);
}

$configPath = dirname(__DIR__, 2) . '/gponlink-lead-config.php';
if (!is_file($configPath)) {
    error_log('Lead form configuration is missing outside the site root.');
    respond(503, ['error' => 'Форма тимчасово недоступна. Зателефонуйте нам.']);
}
$config = require $configPath;
if (!is_array($config) || empty($config['telegram_bot_token']) || empty($config['telegram_chat_id'])) {
    error_log('Lead form Telegram configuration is incomplete.');
    respond(503, ['error' => 'Форма тимчасово недоступна. Зателефонуйте нам.']);
}
$token = $config['telegram_bot_token'];
$chatId = $config['telegram_chat_id'];
if (!is_string($token) || !preg_match('/^\d+:[A-Za-z0-9_-]+$/', $token) || !is_string($chatId)) {
    error_log('Lead form Telegram configuration is invalid.');
    respond(503, ['error' => 'Форма тимчасово недоступна. Зателефонуйте нам.']);
}

$requestType = clean($payload['requestType'] ?? '', 50) === 'consultation' ? 'Консультація' : 'Підключення';
$fields = [
    '<b>Нова заявка · Укртелеком</b>',
    '<b>Тип:</b> ' . escape($requestType),
    '<b>Ім’я:</b> ' . escape($name),
    '<b>Телефон:</b> <a href="tel:' . escape($phone) . '">' . escape($phone) . '</a>',
    '<b>Область:</b> ' . escape($oblast ?: '—'),
    '<b>Населений пункт:</b> ' . escape($settlement ?: '—'),
    '<b>Вулиця:</b> ' . escape(clean($payload['street'] ?? '', 120) ?: '—'),
    '<b>Будинок:</b> ' . escape(clean($payload['building'] ?? '', 30) ?: '—'),
    '<b>Тариф:</b> ' . escape(clean($payload['tariff'] ?? '', 100) ?: '—'),
    '<b>Коментар:</b> ' . escape(clean($payload['comment'] ?? '', 500) ?: '—'),
];

$curl = curl_init('https://api.telegram.org/bot' . $token . '/sendMessage');
if ($curl === false) {
    error_log('Lead form could not initialize Telegram delivery.');
    respond(502, ['error' => 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.']);
}
curl_setopt_array($curl, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode([
        'chat_id' => $chatId,
        'text' => implode("\n", $fields),
        'parse_mode' => 'HTML',
        'disable_web_page_preview' => true,
    ], JSON_UNESCAPED_UNICODE),
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 8,
]);
$result = curl_exec($curl);
$status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
$curlError = curl_errno($curl);
curl_close($curl);
$telegram = is_string($result) ? json_decode($result, true) : null;
if ($curlError !== 0 || $status < 200 || $status >= 300 || !is_array($telegram) || ($telegram['ok'] ?? false) !== true) {
    error_log('Lead form Telegram delivery failed. HTTP status: ' . $status . ', cURL error: ' . $curlError);
    respond(502, ['error' => 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.']);
}
respond(200, ['ok' => true]);
