import type { LangKey } from '../../types/language';

// Translations for strings this fork adds. Server language packs do not have them, so without this table every
// language would show the English fallback.
const FORK_STRINGS: Record<string, Partial<Record<LangKey, string>>> = {
  ru: {
    ApiSetupTitle: 'Подключение к Telegram',
    ApiSetupDescription: 'Создайте приложение на {link} и вставьте его api_id и api_hash. '
      + 'Они хранятся только на этом компьютере.',
    ApiSetupInvalid: 'Проверьте значения: api_id — число, api_hash — 32 символа',
    Next: 'Далее',
    GhostModeTitle: 'Режим призрака',
    GhostModeHideRead: 'Не отправлять «прочитано»',
    GhostModeHideReadInfo: 'Открытые сообщения остаются непрочитанными для собеседника. '
      + 'Ответ в чат всё равно отмечает его прочитанным.',
    GhostModeHideTyping: 'Не отправлять «печатает»',
    GhostModeStayOffline: 'Всегда офлайн',
    GhostModeStayOfflineInfo: 'Пока приложение открыто, другие видят «был недавно», а не «в сети».',
    GhostModeHideStories: 'Не отмечать истории просмотренными',
    ExtrasTitle: 'История сообщений',
    ExtrasKeepDeleted: 'Сохранять удалённые сообщения',
    ExtrasKeepDeletedInfo: 'Сообщения, удалённые собеседником, остаются в чате полупрозрачными и с корзиной.',
    ExtrasEditHistory: 'Сохранять историю правок',
    ExtrasEditHistoryInfo: 'Наведите на время сообщения, чтобы увидеть прошлые версии.',
    ExtrasHideSponsored: 'Скрывать рекламу',
    ExtrasStreamerMode: 'Режим стримера',
    ExtrasStreamerModeInfo: 'Окно не видно на записи экрана, скриншотах и при демонстрации экрана.',
    MessageTooltipDeletedDate: 'Удалено: {date}',
    MessageTooltipEditHistory: 'Прошлые версии:',
  },
};

export function getForkString(langKey: LangKey, langCode = navigator.language.split('-')[0]) {
  return FORK_STRINGS[langCode]?.[langKey];
}
