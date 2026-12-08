const language = new URLSearchParams(window.location.search).get('lang') === 'ar' ? 'ar' : 'en';
const isArabic = language === 'ar';
const documentTitle = document.querySelector('title');
document.documentElement.lang = language;
document.documentElement.dir = isArabic ? 'rtl' : 'ltr';

if (isArabic) {
  if (documentTitle.dataset.ar) document.title = documentTitle.dataset.ar;
  for (const element of document.querySelectorAll('[data-ar]:not(title)')) {
    element.textContent = element.dataset.ar;
  }
  for (const element of document.querySelectorAll('[data-label-ar]')) {
    element.setAttribute('aria-label', element.dataset.labelAr);
  }
  for (const element of document.querySelectorAll('[data-alt-ar]')) {
    element.alt = element.dataset.altAr;
  }
  for (const link of document.querySelectorAll('[data-local]')) {
    const url = new URL(link.href);
    url.searchParams.set('lang', 'ar');
    link.href = url.href;
  }
}

for (const element of document.querySelectorAll('[data-language-content]')) {
  const active = element.dataset.languageContent === language;
  element.hidden = !active;
  for (const section of element.querySelectorAll('[data-policy-section]')) {
    if (active) section.id = section.dataset.policySection;
    else section.removeAttribute('id');
  }
}

const languageLink = document.querySelector('[data-language]');
if (languageLink) {
  const url = new URL(window.location.href);
  url.searchParams.delete('lang');
  if (!isArabic) url.searchParams.set('lang', 'ar');
  languageLink.href = url.href;
  languageLink.lang = isArabic ? 'en' : 'ar';
  languageLink.textContent = isArabic ? 'English' : 'العربية';
}

const heroScreen = document.querySelector('[data-screen]');
if (heroScreen && isArabic) heroScreen.src = `assets/ar-${heroScreen.dataset.screen}.webp`;

const features = {
  prayers: {
    image: '1-prayers',
    en: ['Know when it’s time.', 'See the next prayer at a glance, with a live countdown and a full schedule for your location.', ['Use your device location or choose a city, town, or village offline.', 'Choose Umm al-Qura or another supported calculation method and fine-tune the times.'], 'Prayer times and the next prayer countdown'],
    ar: ['اعرف متى يحين وقت الصلاة.', 'شاهد وقت الصلاة القادمة مع عدّ تنازلي مباشر وجدول كامل لمواقيت الصلاة في موقعك.', ['استخدم موقع الجهاز أو اختر مدينة أو قرية دون اتصال.', 'اختر تقويم أم القرى أو طريقة حساب أخرى واضبط المواقيت بالدقائق.'], 'مواقيت الصلاة والعد التنازلي للصلاة القادمة'],
  },
  adhan: {
    image: '2-adhan',
    en: ['Choose how you’re reminded.', 'Set an adhan or a simple notification for each prayer.', ['Choose a recording, set a separate Fajr adhan, or add your own recording on supported Android devices.', 'Set an early reminder and use the iqama countdown.'], 'Adhan notification settings in the app'],
    ar: ['اختر التنبيه المناسب لك.', 'اضبط تنبيهًا بالأذان أو إشعارًا بسيطًا لكل صلاة.', ['اختر تسجيلاً، أو خصّص أذان الفجر، أو أضف تسجيلاً من هاتفك على أجهزة أندرويد المدعومة.', 'اضبط تذكيرًا قبل الصلاة واستخدم العد التنازلي للإقامة.'], 'إعدادات تنبيهات الأذان في التطبيق'],
  },
  widget: {
    image: '3-widget',
    en: ['See your day at a glance.', 'Put today’s prayer times on your Android home screen.', ['See the next prayer and the time remaining.', 'Check the full daily schedule without opening the app.'], 'Prayer Times widget on an Android home screen'],
    ar: ['مواقيت يومك بنظرة واحدة.', 'أضف مواقيت اليوم إلى الشاشة الرئيسية على أندرويد.', ['شاهد الصلاة القادمة والوقت المتبقي لها.', 'راجع جدول اليوم دون فتح التطبيق.'], 'أداة مواقيت الصلاة على شاشة أندرويد الرئيسية'],
  },
  qibla: {
    image: '4-qibla',
    en: ['Find the direction of prayer.', 'Use the compass to orient yourself toward the Kaaba.', ['See the Qibla bearing and your current heading.', 'Check your distance to Makkah.'], 'Qibla compass showing the direction of the Kaaba'],
    ar: ['اعرف اتجاه القبلة.', 'استخدم البوصلة لتحديد اتجاه الكعبة المشرفة.', ['شاهد زاوية القبلة والاتجاه الذي يشير إليه جهازك.', 'اطّلع على المسافة إلى مكة المكرمة.'], 'بوصلة القبلة تعرض اتجاه الكعبة المشرفة'],
  },
  mosques: {
    image: '5-mosques',
    en: ['Find a nearby mosque.', 'Explore a map and list of mosques in Saudi Arabia.', ['Filter for Jumu’ah mosques when that information is available.', 'Open directions in Google Maps.'], 'Map of nearby mosques in Saudi Arabia'],
    ar: ['اعثر على مسجد قريب.', 'تصفّح الخريطة وقائمة المساجد داخل المملكة العربية السعودية.', ['اعرض جوامع صلاة الجمعة عند توفر هذه المعلومة.', 'افتح الاتجاهات في خرائط Google.'], 'خريطة المساجد القريبة في السعودية'],
  },
  ramadan: {
    image: '6-ramadan',
    en: ['Plan your Ramadan day.', 'Check imsak, Fajr, and iftar times and count down to the next milestone.', ['Set a reminder for suhoor.', 'Follow a daily reading plan to complete the Quran.'], 'Ramadan screen with imsak, Fajr, and iftar times'],
    ar: ['نظّم يومك في رمضان.', 'اطّلع على أوقات الإمساك والفجر والإفطار والوقت المتبقي حتى الموعد التالي.', ['اضبط تنبيهًا للسحور.', 'تابع وردك اليومي ضمن خطة لختم القرآن.'], 'شاشة رمضان تعرض أوقات الإمساك والفجر والإفطار'],
  },
  azkar: {
    image: '7-azkar',
    en: ['Keep your daily azkar close.', 'Find morning and evening azkar, as well as supplications for prayer, sleep, and other moments.', ['Read Arabic with optional English translation and transliteration.', 'Track each zikr with its counter or use the digital tasbih.'], 'Morning azkar with Arabic text and a repetition counter'],
    ar: ['أذكار يومك في متناولك.', 'اقرأ أذكار الصباح والمساء وأذكار ما بعد الصلاة والنوم وغيرها.', ['اقرأ النص العربي مع الترجمة الإنجليزية والنطق بالأحرف اللاتينية عند الحاجة.', 'تابع كل ذكر باستخدام عدّاده أو استخدم المسبحة الإلكترونية.'], 'أذكار الصباح بالنص العربي وعدّاد التكرار'],
  },
  timetable: {
    image: '8-timetable',
    en: ['Look ahead by a month.', 'Check the next 30 days of prayer times in a single timetable.', ['See Hijri and Gregorian dates in the app.', 'Check the middle and last third of the night for Qiyam al-Layl.'], 'A 30-day prayer timetable'],
    ar: ['خطّط لمواقيت الشهر.', 'راجع مواقيت الصلاة للثلاثين يومًا القادمة في جدول واحد.', ['اطّلع على التاريخين الهجري والميلادي في التطبيق.', 'تحقّق من منتصف الليل والثلث الأخير لقيام الليل.'], 'جدول مواقيت الصلاة لثلاثين يومًا'],
  },
};

const tabs = Array.from(document.querySelectorAll('[data-feature]'));
const panel = document.querySelector('#feature-panel');
const featureTitle = document.querySelector('#feature-title');
const description = document.querySelector('#feature-description');
const details = document.querySelector('#feature-details');
const screen = document.querySelector('#feature-screen');
const dialog = document.querySelector('#screen-dialog');

function selectFeature(tab) {
  const feature = features[tab.dataset.feature];
  const [title, summary, points, alt] = feature[language];

  for (const option of tabs) {
    const selected = option === tab;
    option.setAttribute('aria-selected', String(selected));
    option.tabIndex = selected ? 0 : -1;
  }

  panel.setAttribute('aria-labelledby', tab.id);
  featureTitle.textContent = title;
  description.textContent = summary;
  details.replaceChildren(...points.map((point) => {
    const item = document.createElement('li');
    item.textContent = point;
    return item;
  }));
  screen.alt = alt;
  screen.src = `assets/${language}-${feature.image}.webp`;
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectFeature(tab));
  tab.addEventListener('keydown', (event) => {
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const targets = {
      Home: 0,
      End: tabs.length - 1,
      ArrowRight: (tabs.indexOf(tab) + (isArabic ? -step : step) + tabs.length) % tabs.length,
      ArrowLeft: (tabs.indexOf(tab) + (isArabic ? -step : step) + tabs.length) % tabs.length,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    const nextTab = tabs[targets[event.key]];
    nextTab.focus();
    selectFeature(nextTab);
  });
}

if (tabs.length) {
  selectFeature(tabs[0]);
  screen.addEventListener('load', () => {
    screen.classList.remove('screen-in');
    requestAnimationFrame(() => requestAnimationFrame(() => screen.classList.add('screen-in')));
  });
  document.querySelector('#expand-screen').addEventListener('click', () => {
    const fullScreenImage = document.querySelector('#dialog-screen');
    fullScreenImage.alt = screen.alt;
    fullScreenImage.src = screen.src;
    dialog.showModal();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}

if (isArabic && window.location.hash) {
  const section = document.getElementById(window.location.hash.slice(1));
  if (section?.hasAttribute('data-policy-section')) section.scrollIntoView();
}
