const tariffGroups = [
  {
    title: 'Укртелеком Інтернет',
    subtitle: 'Стабільна швидкість для дому та роботи',
    plans: [
      {
        name: 'Акція для нових абонентів',
        price: '99',
        unit: 'грн/міс',
        description: ' ',
        features: ['Швидкість до 1 Гбіт/с', 'Легке підключення від 1 грн', 'Працює без світла', 'Технологія GPON', 'Ціна може відрізнятися для різних адрес'],
        priceNote: 1,
        popular: true,
      },
      {
        name: 'Регулярний тариф',
        price: '300',
        unit: 'грн/міс',
        description: ' ',
        features: ['Швидкість до 1 Гбіт/с', 'Працює без світла', 'Технологія GPON', 'Тариф залежить від населеного пункту'],
        priceNote: 2,
      },
    ],
  },
  {
    title: 'Інтернет + Телебачення',
    subtitle: 'Комфортний пакет для розваг і щоденного використання',
    plans: [
      {
        name: 'Оптимальний Дует',
        price: '400',
        unit: 'грн/міс',
        description: 'Інтернет до 1 Гбіт/с + понад 440 каналів',
        features: ['Інтернет до 1 Гбіт/с', 'Телебачення: понад 440 каналів', 'Понад 14 500 фільмів', 'Спортивні та преміальні канали'],
        popular: true,
      },
      {
        name: 'Максимальний Дует',
        price: '600',
        unit: 'грн/міс',
        description: 'Інтернет до 1 Гбіт/с + понад 480 каналів',
        features: ['Інтернет до 1 Гбіт/с', 'Телебачення: понад 480 каналів', 'Понад 16 000 фільмів', 'Спортивні та преміальні канали', 'Топові спортивні трансляції'],
      },
    ],
  },
  {
    title: 'Тарифи Телебачення',
    subtitle: 'Вибір для фільмів, спорту та живих трансляцій',
    sections: [
      {
        title: 'Основні передплати',
        plans: [
          {
            name: 'MEGAPACK',
            price: '499',
            unit: 'грн/міс',
            description: 'Максимальний',
            features: ['Понад 480 каналів', 'Понад 16 000 фільмів', 'Спортивні та преміальні канали', 'Топові спортивні трансляції'],
          },
          {
            name: 'Спорт',
            price: '399',
            unit: 'грн/міс',
            description: 'Спортивна передплата',
            features: [
              'Ексклюзивні футбольні трансляції: Ліга чемпіонів, Ла Ліга, Серія А, УПЛ',
              'Понад 40 спортивних каналів: MEGOGO Футбол, Setanta Sports, Eurosport',
              'Понад 11 500 фільмів, серіалів та мультфільмів у подарунок',
              'Трансляції боксу, Формули-1, НБА та НХЛ',
              'Великий архів записів матчів та оглядів',
              'Перегляд на 2 пристроях одночасно',
            ],
          },
          {
            name: 'ТБ+Кіно Промо',
            price: 'від 1 до 49',
            unit: 'грн за промо-період',
            description: 'Промокод / спецпропозиція',
            priceRange: true,
            features: [
              'Максимальний тест-драйв тарифу за символічну ціну',
              'Активація через спеціальний промокод або партнерську пропозицію',
              'Повний доступ до 440+ каналів та кінобази на час промо-періоду',
              'Далі — 249 грн/міс',
            ],
          },
        ],
      },
      {
        title: 'Акційні пропозиції',
        promotion: true,
        plans: [
          {
            name: 'ТБ+',
            price: '50',
            unit: 'грн/міс',
            description: 'Перші 91 день · далі 149 грн/міс',
            promotion: true,
            badge: 'АКЦІЯ',
            features: [
              'Понад 420 телеканалів та 11 500+ фільмів і серіалів',
              'Суперціна: 50 грн/міс на перші 91 день',
              'Автоматичне продовження за ціною 149 грн/міс',
              'Повний доступ до матчів українського футболу на УПЛ ТБ',
              'Архів записів програм до 14 днів',
              'До 5 пристроїв для всієї родини',
            ],
          },
          {
            name: 'ТБ+Кіно',
            price: '99',
            unit: 'грн/міс',
            description: 'Перші 91 день · далі 249 грн/міс',
            promotion: true,
            badge: 'АКЦІЯ',
            features: [
              'Понад 440 телеканалів та понад 12 500 фільмів у високій якості',
              'Акційна ціна: 99 грн/міс на перші 91 день',
              'Автоматичне продовження за ціною 249 грн/міс',
              'Доступ до матчів українського футболу на каналі УПЛ ТБ',
              'Керування прямим ефіром та інтерактивний архів телепередач',
              'Кіно без реклами на 5 пристроях одночасно',
            ],
          },
          {
            name: 'Легкий',
            price: '50',
            unit: 'грн/міс',
            description: 'Перші 91 день · далі 129 грн/міс',
            promotion: true,
            badge: 'АКЦІЯ',
            features: [
              'Понад 390 телеканалів та понад 10 500 фільмів і серіалів',
              'Старт без переплат: 50 грн/міс на перші 91 день',
              'Автоматичне продовження за ціною 129 грн/міс',
              'Прямі трансляції матчів українського футболу на УПЛ ТБ',
              'Пауза, перемотування та інтерактивний архів ефіру',
              'Перегляд на 5 пристроях одночасно',
            ],
          },
        ],
      },
    ],
  },
]

export function renderTariffsMarkup() {
  const displayedGroups = [tariffGroups[0], tariffGroups[2], tariffGroups[1]]
  const tabs = displayedGroups.map((group, index) => `
    <button class="tariff-tab${index === 0 ? ' is-active' : ''}" id="tariff-tab-${index}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="tariff-panel-${index}" tabindex="${index === 0 ? '0' : '-1'}">
      ${group.title === 'Укртелеком Інтернет' ? 'Інтернет' : group.title === 'Інтернет + Телебачення' ? 'Інтернет + ТБ' : 'Телебачення'}
    </button>
  `).join('')
  const panels = displayedGroups.map((group, groupIndex) => `
    <section class="tariff-group" id="tariff-panel-${groupIndex}" role="tabpanel" aria-labelledby="tariff-tab-${groupIndex}"${groupIndex === 0 ? '' : ' hidden'}>
      <div class="tariff-group__header">
        <span class="section-kicker">${group.title}</span>
        <p>${group.subtitle}</p>
      </div>
      <div class="tariff-group__sections">
        ${(group.sections || [{ title: '', plans: group.plans }]).map((section) => `
          <div class="tariff-subsection${section.promotion ? ' tariff-subsection--promos' : ''}">
            ${section.title ? `<h3 class="tariff-subsection__title">${section.title}</h3>` : ''}
            <div class="tariff-group__cards${section.plans.length === 2 ? ' tariff-group__cards--pair' : ''}">
              ${section.plans.map((tariff, index) => `
          <article class="tariff-card${tariff.popular ? ' tariff-card--popular' : ''}${tariff.promotion ? ' tariff-card--promotion' : ''}${tariff.priceRange ? ' tariff-card--price-range' : ''}">
            ${tariff.badge || tariff.popular ? `<span class="popular-tag">${tariff.badge || (tariff.priceNote ? 'АКЦІЯ' : 'НАЙПОПУЛЯРНІШЕ')}</span>` : ''}
            <div class="tariff-card__top"><span class="tariff-card__index">0${index + 1}</span><span class="tariff-card__description">${tariff.description}</span></div>
            <h3>${tariff.name}</h3>
            <div class="tariff-card__speed"><strong>${tariff.price}</strong>${tariff.priceNote ? `<sup class="tariff-price-note">${'*'.repeat(tariff.priceNote)}</sup>` : ''}<span>${tariff.unit}</span></div>
            <div class="speed-line"><i style="--speed:${(index + 1) * 28}%"></i></div>
            <ul>${tariff.features.map((feature) => {
              const isFootnote = feature.includes('певних акційних населених пунктах')
              return `<li><span class="tariff-feature__marker${isFootnote ? ' tariff-feature__marker--footnote' : ''}" aria-hidden="true">${isFootnote ? '*' : '✓'}</span>${feature}</li>`
            }).join('')}</ul>
            <button class="button ${tariff.popular ? 'button--dark' : 'button--outline'}" type="button" data-open-form data-form-type="connection" data-tariff="${group.title} — ${tariff.name}">Обрати тариф <span aria-hidden="true">→</span></button>
          </article>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `).join('')
  return `
    <div class="tariff-tabs" role="tablist" aria-label="Категорії тарифів">${tabs}</div>
    <div class="tariff-panels">${panels}</div>
  `
}

export function renderTariffNotesMarkup() {
  return `
    <p class="fine-print fine-print--offer">* Акційна ціна 99 грн/міс діє для нових абонентів у певних населених пунктах. Уточніть доступність для вашої адреси.</p>
    <p class="fine-print fine-print--offer">** Вартість регулярного тарифу залежить від населеного пункту.</p>

  `
}
