import type { ServiceUi } from '../../lib/service-types'

export const serviceUi: ServiceUi = {
  navServices: 'Сервисы',
  hubMetaTitle: 'Сервисы',
  hubMetaDescription:
    'Рантаймы, базы данных, серверы и локальные инструменты, которые Envis может устанавливать, настраивать и изолировать в macOS, Windows и Linux.',
  hubTitle: 'Сервисы, которыми управляет Envis',
  hubLede:
    'Envis устанавливает, настраивает и изолирует рантаймы, базы данных, серверы и локальные инструменты, необходимые вашим проектам. Выберите сервис, чтобы увидеть, чем управляет его панель и как он встраивается в окружение.',
  hubRunnableTitle: 'Запускаемые сервисы',
  hubRunnableDescription:
    'Запускаемые сервисы можно запускать, останавливать и перезапускать из Envis. Внутри окружения они хранят собственный каталог данных, порт и конфигурацию.',
  hubToolchainTitle: 'Сервисы цепочки инструментов',
  hubToolchainDescription:
    'Сервисы цепочки инструментов устанавливаются и настраиваются Envis, но не работают как демоны. Активация окружения добавляет их бинарные файлы в PATH терминала и экспортирует необходимые переменные окружения.',
  hubCategories: {
    Languages: 'Языки',
    Databases: 'Базы данных',
    Servers: 'Серверы',
    'Custom & tools': 'Пользовательские и инструменты',
  },
  hubResources: 'Дополнительные ресурсы',
  serviceKindLabels: {
    Runnable: 'Запускаемый',
    Toolchain: 'Цепочка инструментов',
  },
  service: 'Сервис',
  category: 'Категория',
  type: 'Тип',
  updated: 'Обновлено',
  whatEnvisManages: 'Чем управляет Envis',
  configuration: 'Конфигурация',
  gettingStarted: 'Начало работы',
  notes: 'Примечания',
  faq: 'Часто задаваемые вопросы',
  furtherReading: 'Дополнительные материалы',
  relatedServices: 'Связанные сервисы',
  allServices: 'Все сервисы',
  versionDownloads: 'Загрузка старых версий',
  allVersionDownloads: 'Все загрузки версий',
  docs: 'Документация Envis',
  guides: 'Руководства Envis',
  corepackGuide: 'Руководство по Corepack',
  npmGuide: 'Руководство по npm registry',
}
