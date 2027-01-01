import type { AlsoItem, CaseSummary } from '../schema';

export const cases: CaseSummary[] = [
  {
    slug: 'unity',
    meta: ['2022–2026', 'Unity, ironSource'],
    title: 'Платформа монетизації для розробників ігор',
    summary:
      'Я створював аналітичні дашборди на React і Next.js для розробників ігор та ініціював перехід бекенду на сервіси NestJS: поетапно й паралельно з продуктовою роботою.',
    result:
      'Після перенесення вибраних операцій в обробник Amazon SQS відповідні API-запити могли завершуватися ще до закінчення фонової обробки.',
    highlights: [
      'Ініціював міграцію на NestJS і спроєктував окремі сервіси',
      'Запропонував і впровадив gRPC між сервісами; типи клієнта й сервера ми генерували зі спільних визначень Protocol Buffers',
      'Дашборди на React, Next.js, TanStack Query і TanStack Table',
    ],
    tags: ['бекенд', 'фронтенд', 'інфраструктура', 'ai-інструменти'],
    diagram: 'architecture',
  },
  {
    slug: 'career-pro',
    meta: ['2021', 'Career PRO'],
    title: 'Huntd: застосунок для iOS і Android, випущений самотужки',
    summary:
      'Я обрав стек, створив застосунок на React Native і Apollo GraphQL, налаштував автотести й CI/CD і випустив його в App Store та Google Play як єдиний розробник.',
    tags: ['мобільна розробка', 'релізи'],
    diagram: 'release',
  },
];

export const also: AlsoItem[] = [
  {
    label: 'monobank',
    description:
      'у Mate Academy я реалізував наскрізну інтеграцію з API monobank для студентських кредитів і оплати частинами, працюючи з менеджерами та інженерами банку від вимог до тестування.',
  },
];
