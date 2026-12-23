import { describe, expect, it } from 'vitest';

import { messagesOf, write } from '../../../testing/catalog-messages';
import { ar } from './ar';
import type { Messages } from './en';
import { ru } from './ru';

/**
 * The exact text of every message that counts something, in the two languages with more forms than
 * one and other. Each list has one text for each form, in the order of the counts below.
 */
const ARABIC_COUNTS = [0, 1, 2, 3, 11, 100];
const ARABIC: Readonly<Record<string, readonly string[]>> = {
  'tracks.selected': [
    'لم يُحدد أي مقطع',
    'حُدد مقطع واحد',
    'حُدد مقطعان',
    'حُددت 3 مقاطع',
    'حُدد 11 مقطعًا',
    'حُدد 100 مقطع',
  ],
  'titles.groupTracks': [
    'تجميع أي مقطع',
    'تجميع مقطع واحد',
    'تجميع مقطعين',
    'تجميع 3 مقاطع',
    'تجميع 11 مقطعًا',
    'تجميع 100 مقطع',
  ],
  'titles.left': [
    'لم يتبقَّ في القرص أي حرف.',
    'تبقّى في القرص حرف واحد.',
    'تبقّى في القرص حرفان.',
    'تبقّت في القرص 3 أحرف.',
    'تبقّى في القرص 11 حرفًا.',
    'تبقّى في القرص 100 حرف.',
  ],
  'titles.fullWidthLeft': [
    'لم يتبقَّ في القرص أي حرف كامل العرض.',
    'تبقّى في القرص حرف واحد كامل العرض.',
    'تبقّى في القرص حرفان كاملا العرض.',
    'تبقّت في القرص 3 أحرف كاملة العرض.',
    'تبقّى في القرص 11 حرفًا كامل العرض.',
    'تبقّى في القرص 100 حرف كامل العرض.',
  ],
  'erase.deleteTitle': [
    'هل تريد حذف أي مقطع؟',
    'هل تريد حذف مقطع واحد؟',
    'هل تريد حذف مقطعين؟',
    'هل تريد حذف 3 مقاطع؟',
    'هل تريد حذف 11 مقطعًا؟',
    'هل تريد حذف 100 مقطع؟',
  ],
  'erase.deleteWarning': [
    'لن يُمحى أي مقطع من القرص. لا يمكن التراجع عن هذا الإجراء.',
    'سيُمحى مقطع واحد من القرص. لا يمكن التراجع عن هذا الإجراء.',
    'سيُمحى مقطعان من القرص. لا يمكن التراجع عن هذا الإجراء.',
    'ستُمحى 3 مقاطع من القرص. لا يمكن التراجع عن هذا الإجراء.',
    'سيُمحى 11 مقطعًا من القرص. لا يمكن التراجع عن هذا الإجراء.',
    'سيُمحى 100 مقطع من القرص. لا يمكن التراجع عن هذا الإجراء.',
  ],
  'erase.deleteConfirm': [
    'حذف أي مقطع',
    'حذف مقطع واحد',
    'حذف مقطعين',
    'حذف 3 مقاطع',
    'حذف 11 مقطعًا',
    'حذف 100 مقطع',
  ],
  'import.ignored': [
    'سيُتجاهل المقطع 1 من الملف.',
    'سيُتجاهل المقطعان 1 و2 من الملف.',
    'ستُتجاهل المقاطع 1 و2 و3 من الملف.',
  ],
  'upload.upload': [
    'نقل أي مقطع',
    'نقل المقطع',
    'نقل مقطعين',
    'نقل 3 مقاطع',
    'نقل 11 مقطعًا',
    'نقل 100 مقطع',
  ],
  'upload.uploaded': [
    'لم يُنقل أي مقطع.',
    'نُقل مقطع واحد.',
    'نُقل مقطعان.',
    'نُقلت 3 مقاطع.',
    'نُقل 11 مقطعًا.',
    'نُقل 100 مقطع.',
  ],
  'recording.title': [
    'تسجيل أي مقطع',
    'تسجيل المقطع',
    'تسجيل مقطعين',
    'تسجيل 3 مقاطع',
    'تسجيل 11 مقطعًا',
    'تسجيل 100 مقطع',
  ],
  'recording.savedTo': [
    'لم يُحفظ أي ملف في «\u2068X\u2069»',
    'حُفظ ملف واحد في «\u2068X\u2069»',
    'حُفظ ملفان في «\u2068X\u2069»',
    'حُفظت 3 ملفات في «\u2068X\u2069»',
    'حُفظ 11 ملفًا في «\u2068X\u2069»',
    'حُفظ 100 ملف في «\u2068X\u2069»',
  ],
  'recording.downloads': [
    'لم يُطلب من المتصفح أي تنزيل',
    'طُلب من المتصفح تنزيل واحد',
    'طُلب من المتصفح تنزيلان',
    'طُلبت من المتصفح 3 تنزيلات',
    'طُلب من المتصفح 11 تنزيلًا',
    'طُلب من المتصفح 100 تنزيل',
  ],
  'identify.title': [
    'التعرّف على أي مقطع',
    'التعرّف على المقطع',
    'التعرّف على مقطعين',
    'التعرّف على 3 مقاطع',
    'التعرّف على 11 مقطعًا',
    'التعرّف على 100 مقطع',
  ],
  'identify.about': [
    'أقل من دقيقة.',
    'دقيقة واحدة تقريبًا.',
    'دقيقتان تقريبًا.',
    '3 دقائق تقريبًا.',
    '11 دقيقة تقريبًا.',
    '100 دقيقة تقريبًا.',
  ],
  'identify.upToAbout': [
    'أقل من دقيقة.',
    'دقيقة واحدة تقريبًا على الأكثر.',
    'دقيقتان تقريبًا على الأكثر.',
    '3 دقائق تقريبًا على الأكثر.',
    '11 دقيقة تقريبًا على الأكثر.',
    '100 دقيقة تقريبًا على الأكثر.',
  ],
};

const RUSSIAN_COUNTS = [1, 2, 5];
const RUSSIAN: Readonly<Record<string, readonly string[]>> = {
  'tracks.selected': ['Выбрано: 1 трек', 'Выбрано: 2 трека', 'Выбрано: 5 треков'],
  'titles.groupTracks': ['Сгруппировать 1 трек', 'Сгруппировать 2 трека', 'Сгруппировать 5 треков'],
  'titles.left': [
    'На диске остался 1 символ.',
    'На диске осталось 2 символа.',
    'На диске осталось 5 символов.',
  ],
  'titles.fullWidthLeft': [
    'На диске остался 1 полноширинный символ.',
    'На диске осталось 2 полноширинных символа.',
    'На диске осталось 5 полноширинных символов.',
  ],
  'erase.deleteTitle': ['Удалить 1 трек?', 'Удалить 2 трека?', 'Удалить 5 треков?'],
  'erase.deleteWarning': [
    'С диска будет стёрт 1 трек. Это действие нельзя отменить.',
    'С диска будут стёрты 2 трека. Это действие нельзя отменить.',
    'С диска будет стёрто 5 треков. Это действие нельзя отменить.',
  ],
  'erase.deleteConfirm': ['Удалить 1 трек', 'Удалить 2 трека', 'Удалить 5 треков'],
  'import.ignored': ['Не будет учтён трек 1 из файла.', 'Не будут учтены треки 1 и 2 из файла.'],
  'upload.upload': ['Перенести трек', 'Перенести 2 трека', 'Перенести 5 треков'],
  'upload.uploaded': ['Перенесено: 1 трек.', 'Перенесено: 2 трека.', 'Перенесено: 5 треков.'],
  'recording.title': ['Записать трек', 'Записать 2 трека', 'Записать 5 треков'],
  'recording.savedTo': [
    'Сохранено в «X»: 1 файл',
    'Сохранено в «X»: 2 файла',
    'Сохранено в «X»: 5 файлов',
  ],
  'recording.downloads': [
    'Запрошено у браузера: 1 загрузка',
    'Запрошено у браузера: 2 загрузки',
    'Запрошено у браузера: 5 загрузок',
  ],
  'identify.title': ['Распознать трек', 'Распознать 2 трека', 'Распознать 5 треков'],
  'identify.about': ['Примерно 1 минута.', 'Примерно 2 минуты.', 'Примерно 5 минут.'],
  'identify.upToAbout': ['Примерно до 1 минуты.', 'Примерно до 2 минут.', 'Примерно до 5 минут.'],
};

/** Names the tracks instead of counting them, so it takes a list. */
const LISTED = 'import.ignored';

/** The paths of the messages that choose a plural form. */
const countingPaths = (catalog: Messages) =>
  messagesOf(catalog)
    .filter(([, message]) => /\b(?:plural|tracks)\(/u.test(message.toString()))
    .map(([path]) => path)
    .sort();

describe.each([
  { language: 'Arabic', catalog: ar, counts: ARABIC_COUNTS, expected: ARABIC },
  { language: 'Russian', catalog: ru, counts: RUSSIAN_COUNTS, expected: RUSSIAN },
])('the $language plural forms', ({ catalog, counts, expected }) => {
  const texts = new Map(messagesOf(catalog));

  it('are all listed here', () => {
    expect(Object.keys(expected).sort()).toEqual(countingPaths(catalog));
  });

  it.each(Object.entries(expected).filter(([path]) => path !== LISTED))(
    'of %s have their own text',
    (path, forms) => {
      expect(counts.map((count) => write(texts.get(path), [count, 'X']))).toEqual(forms);
    },
  );

  it('of the ignored tracks have their own text', () => {
    const numbers = (expected[LISTED] ?? []).map((_, last) =>
      Array.from({ length: last + 1 }, (_item, index) => index + 1),
    );
    expect(numbers.map((list) => write(texts.get(LISTED), [list]))).toEqual(expected[LISTED]);
  });
});
