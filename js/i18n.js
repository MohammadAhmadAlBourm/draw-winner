// Interface text in English and Arabic.
// A message is a string, or an object of plural forms chosen by the `count` parameter.

export const MESSAGES = {
    en: {
        'app.name': 'Draw Winner',
        'app.skip': 'Skip to content',
        'app.language': 'Language',
        'app.privacy': 'Your employee list stays in this browser. Nothing is uploaded.',

        'nav.label': 'Main',
        'nav.draw': 'Draw',
        'nav.winners': 'Winners',
        'nav.employees': 'Employees',

        'upload.title': 'Add your employee list',
        'upload.hint': 'Choose an Excel or CSV file, or drop it here. 10 MB at most.',
        'upload.choose': 'Choose a file',
        'upload.reading': 'Reading the file…',
        'upload.columns': 'Columns it needs',
        'upload.sample': 'Get the sample file',

        'stage.label': 'Draw stage',
        'stage.ready': 'Ready to draw',
        'stage.winner': 'Winner',
        'stage.draw': 'Draw a winner',
        'stage.drawing': 'Drawing…',
        'stage.left': {
            one: '{count} of {total} employees left in the draw',
            other: '{count} of {total} employees left in the draw'
        },
        'stage.finished': 'Everyone on the list has been drawn',
        'stage.announce': 'Winner {order}: {name}, employee ID {id}',
        'stage.present': 'Present full screen',
        'stage.exit': 'Exit full screen',

        'summary.title': 'This draw',
        'summary.total': 'Employees',
        'summary.remaining': 'Left in the draw',
        'summary.winners': 'Winners',
        'summary.progress': '{winners} of {total} employees drawn',
        'summary.latest': 'Latest winners',
        'summary.latestEmpty': 'Winners appear here as you draw them.',
        'summary.seeAll': 'See all winners',

        'list.loaded': {
            one: '{count} employee loaded',
            other: '{count} employees loaded'
        },
        'list.skipped': {
            one: '{count} row skipped: it was missing a name or ID, or repeated an ID.',
            other: '{count} rows skipped: they were missing a name or ID, or repeated an ID.'
        },
        'list.replace': 'Replace list',
        'list.reset': 'Reset',
        'list.export': 'Export winners',

        'table.search': 'Search by name or ID',
        'table.sort': 'Sort by',
        'table.noMatches': 'No matches',
        'table.noMatchesHint': 'Check the spelling, or clear the search and filter to see everyone.',
        'table.clear': 'Clear search and filter',
        'table.range': '{from} to {to} of {total}',
        'table.pages': 'Table pages',
        'table.previous': 'Previous page',
        'table.next': 'Next page',

        'column.order': 'Winner',
        'column.nameEn': 'English name',
        'column.nameAr': 'Arabic name',
        'column.id': 'Employee ID',
        'column.status': 'Status',

        'winners.intro': {
            zero: 'No winners drawn yet',
            one: '{count} winner, in the order drawn',
            other: '{count} winners, in the order drawn'
        },
        'winners.caption': 'Winners in the order drawn',
        'winners.empty': 'No winners yet',
        'winners.emptyHint': 'Draw a winner and they will be listed here, ready to export.',
        'winners.goToDraw': 'Go to the draw',

        'employees.caption': 'Employees and whether they have won',
        'employees.empty': 'No employee list loaded',
        'employees.emptyHint': 'Load an Excel or CSV file to see who is in the draw.',
        'employees.filter': 'Show',
        'employees.all': 'All',
        'employees.in': 'In the draw',
        'employees.won': 'Winners',
        'employees.statusIn': 'In the draw',
        'employees.statusWon': 'Winner {order}',

        'dialog.cancel': 'Cancel',
        'dialog.reset.title': 'Reset the draw?',
        'dialog.reset.body': 'This clears the employee list and all winners. It cannot be undone.',
        'dialog.reset.confirm': 'Reset the draw',
        'dialog.replace.title': 'Replace the list and clear the winners?',
        'dialog.replace.body': {
            one: 'Loading {file} starts a new draw. The {count} winner you have drawn will be lost unless you export first.',
            other: 'Loading {file} starts a new draw. The {count} winners you have drawn will be lost unless you export first.'
        },
        'dialog.replace.confirm': 'Replace the list',

        'toast.dismiss': 'Dismiss',
        'toast.reset': 'Draw reset',
        'toast.exported': 'Winners exported',

        'error.noFile': 'No file selected.',
        'error.fileType': 'That file type is not supported. Choose an .xlsx, .xls or .csv file.',
        'error.fileSize': 'That file is larger than 10 MB. Choose a smaller one.',
        'error.empty': 'That file has no employee rows. Add at least one row under the column headings.',
        'error.columns': 'Missing columns: {columns}. Add them to the first row of the sheet and try again.',
        'error.noRecords': 'No complete employee rows found. Each row needs an ID, an English name and an Arabic name.',
        'error.read': 'That file could not be read. Check that it opens in Excel, then try again.',
        'error.reader': 'The spreadsheet reader did not load. Check your internet connection and refresh the page.',
        'error.draw': 'The draw did not finish. Try again.',
        'error.export': 'The winners file could not be created. Try again.',
        'error.noWinners': 'There are no winners to export yet.'
    },

    ar: {
        'app.name': 'سحب الفائزين',
        'app.skip': 'انتقل إلى المحتوى',
        'app.language': 'اللغة',
        'app.privacy': 'تبقى قائمة الموظفين في هذا المتصفح، ولا يُرفع أي شيء.',

        'nav.label': 'الرئيسية',
        'nav.draw': 'السحب',
        'nav.winners': 'الفائزون',
        'nav.employees': 'الموظفون',

        'upload.title': 'أضف قائمة الموظفين',
        'upload.hint': 'اختر ملف Excel أو CSV أو أفلته هنا. الحد الأقصى 10 ميغابايت.',
        'upload.choose': 'اختر ملفًا',
        'upload.reading': 'جارٍ قراءة الملف…',
        'upload.columns': 'الأعمدة المطلوبة',
        'upload.sample': 'نزّل الملف النموذجي',

        'stage.label': 'منصة السحب',
        'stage.ready': 'جاهز للسحب',
        'stage.winner': 'الفائز',
        'stage.draw': 'اسحب فائزًا',
        'stage.drawing': 'جارٍ السحب…',
        'stage.left': {
            other: 'المتبقون في السحب: {count} من أصل {total}'
        },
        'stage.finished': 'تم سحب جميع الموظفين في القائمة',
        'stage.announce': 'الفائز {order}: {name}، الرقم الوظيفي {id}',
        'stage.present': 'عرض بملء الشاشة',
        'stage.exit': 'إنهاء ملء الشاشة',

        'summary.title': 'هذا السحب',
        'summary.total': 'الموظفون',
        'summary.remaining': 'المتبقون في السحب',
        'summary.winners': 'الفائزون',
        'summary.progress': 'عدد الفائزين: {winners} من أصل {total}',
        'summary.latest': 'أحدث الفائزين',
        'summary.latestEmpty': 'يظهر الفائزون هنا عند سحبهم.',
        'summary.seeAll': 'عرض كل الفائزين',

        'list.loaded': {
            one: 'تم تحميل موظف واحد',
            two: 'تم تحميل موظفَين',
            few: 'تم تحميل {count} موظفين',
            many: 'تم تحميل {count} موظفًا',
            other: 'تم تحميل {count} موظف'
        },
        'list.skipped': {
            other: 'عدد الصفوف التي تم تجاوزها: {count}، لنقص الاسم أو الرقم الوظيفي أو لتكرار الرقم.'
        },
        'list.replace': 'استبدال القائمة',
        'list.reset': 'إعادة الضبط',
        'list.export': 'تصدير الفائزين',

        'table.search': 'ابحث بالاسم أو الرقم الوظيفي',
        'table.sort': 'الترتيب حسب',
        'table.noMatches': 'لا توجد نتائج',
        'table.noMatchesHint': 'تحقق من الكتابة، أو امسح البحث والتصفية لعرض الجميع.',
        'table.clear': 'مسح البحث والتصفية',
        'table.range': '{from} إلى {to} من أصل {total}',
        'table.pages': 'صفحات الجدول',
        'table.previous': 'الصفحة السابقة',
        'table.next': 'الصفحة التالية',

        'column.order': 'الفائز',
        'column.nameEn': 'الاسم بالإنجليزية',
        'column.nameAr': 'الاسم بالعربية',
        'column.id': 'الرقم الوظيفي',
        'column.status': 'الحالة',

        'winners.intro': {
            zero: 'لم يُسحب أي فائز بعد',
            one: 'فائز واحد، حسب ترتيب السحب',
            two: 'فائزان، حسب ترتيب السحب',
            few: '{count} فائزين، حسب ترتيب السحب',
            many: '{count} فائزًا، حسب ترتيب السحب',
            other: '{count} فائز، حسب ترتيب السحب'
        },
        'winners.caption': 'الفائزون حسب ترتيب السحب',
        'winners.empty': 'لا يوجد فائزون بعد',
        'winners.emptyHint': 'اسحب فائزًا وسيظهر هنا جاهزًا للتصدير.',
        'winners.goToDraw': 'انتقل إلى السحب',

        'employees.caption': 'الموظفون وحالة فوزهم',
        'employees.empty': 'لم تُحمَّل قائمة الموظفين',
        'employees.emptyHint': 'حمّل ملف Excel أو CSV لعرض المشاركين في السحب.',
        'employees.filter': 'عرض',
        'employees.all': 'الكل',
        'employees.in': 'في السحب',
        'employees.won': 'الفائزون',
        'employees.statusIn': 'في السحب',
        'employees.statusWon': 'الفائز {order}',

        'dialog.cancel': 'إلغاء',
        'dialog.reset.title': 'هل تريد إعادة ضبط السحب؟',
        'dialog.reset.body': 'سيؤدي ذلك إلى مسح قائمة الموظفين وجميع الفائزين، ولا يمكن التراجع عنه.',
        'dialog.reset.confirm': 'إعادة ضبط السحب',
        'dialog.replace.title': 'هل تريد استبدال القائمة ومسح الفائزين؟',
        'dialog.replace.body': {
            other: 'تحميل {file} يبدأ سحبًا جديدًا. ستفقد الفائزين الحاليين (العدد: {count}) ما لم تصدّرهم أولًا.'
        },
        'dialog.replace.confirm': 'استبدال القائمة',

        'toast.dismiss': 'إغلاق',
        'toast.reset': 'تمت إعادة ضبط السحب',
        'toast.exported': 'تم تصدير الفائزين',

        'error.noFile': 'لم يتم اختيار ملف.',
        'error.fileType': 'نوع الملف غير مدعوم. اختر ملفًا بصيغة ‎.xlsx أو ‎.xls أو ‎.csv.',
        'error.fileSize': 'حجم الملف أكبر من 10 ميغابايت. اختر ملفًا أصغر.',
        'error.empty': 'لا يحتوي الملف على صفوف موظفين. أضف صفًا واحدًا على الأقل تحت عناوين الأعمدة.',
        'error.columns': 'أعمدة ناقصة: {columns}. أضفها إلى الصف الأول في الورقة ثم حاول مجددًا.',
        'error.noRecords': 'لم يُعثر على صفوف مكتملة. يحتاج كل صف إلى رقم وظيفي واسم بالإنجليزية واسم بالعربية.',
        'error.read': 'تعذّرت قراءة الملف. تأكد من أنه يفتح في Excel ثم حاول مجددًا.',
        'error.reader': 'لم يتم تحميل قارئ الجداول. تحقق من اتصال الإنترنت ثم حدّث الصفحة.',
        'error.draw': 'لم يكتمل السحب. حاول مجددًا.',
        'error.export': 'تعذّر إنشاء ملف الفائزين. حاول مجددًا.',
        'error.noWinners': 'لا يوجد فائزون لتصديرهم بعد.'
    }
};

let locale = 'en';
let pluralRules = new Intl.PluralRules('en');

export function setLocale(next) {
    locale = next;
    pluralRules = new Intl.PluralRules(next);
}

export function getLocale() {
    return locale;
}

export function t(key, params = {}) {
    let message = MESSAGES[locale][key];

    if (typeof message === 'object') {
        const form = params.count === 0 && message.zero ? 'zero' : pluralRules.select(params.count);
        message = message[form] ?? message.other;
    }

    // Bidi isolates keep a Latin name or ID in place inside Arabic text, and the reverse.
    return message.replace(/\{(\w+)\}/g, (_, name) => {
        const value = params[name];
        return typeof value === 'number' ? value : `\u2068${value}\u2069`;
    });
}

/** Fills every element marked with data-i18n, data-i18n-label or data-i18n-placeholder. */
export function translateDocument(root = document) {
    for (const element of root.querySelectorAll('[data-i18n]')) {
        element.textContent = t(element.dataset.i18n);
    }
    for (const element of root.querySelectorAll('[data-i18n-label]')) {
        element.setAttribute('aria-label', t(element.dataset.i18nLabel));
    }
    for (const element of root.querySelectorAll('[data-i18n-placeholder]')) {
        element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
    }
}

/** The employee's names ordered for the current interface language. */
export function namesOf(employee) {
    const english = { text: employee.nameEn, lang: 'en' };
    const arabic = { text: employee.nameAr, lang: 'ar' };
    return locale === 'ar' ? [arabic, english] : [english, arabic];
}
