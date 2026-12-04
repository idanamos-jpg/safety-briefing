/*! © 2026 עידן עמוס (Idan Amos). כל הזכויות שמורות. All rights reserved.
 *  אין להעתיק, להפיץ, לשנות או לעשות שימוש מסחרי בקוד זה ללא אישור מראש ובכתב מעידן עמוס.
 *  No copying, distribution, modification or commercial use without prior written permission from Idan Amos. */
/* ===== shared.js — תרגומים, כלים משותפים, משטח חתימה ===== */

const LANGS = [
  { code: 'he', name: 'עברית', dir: 'rtl' },
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'ru', name: 'Русский', dir: 'ltr' },
  { code: 'ro', name: 'Română', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी', dir: 'ltr' },
  { code: 'si', name: 'සිංහල', dir: 'ltr' },
  { code: 'zh', name: '中文', dir: 'ltr' },
];

const TOPIC_KEYS = ['ppe', 'height', 'openings', 'housekeeping', 'coordination', 'tools'];
const TOPIC_ICONS = { ppe: '⛑️', height: '🪜', openings: '🚧', housekeeping: '🧹', coordination: '🤝', tools: '🛠️' };

const TOPICS = {
  he: {
    ppe: { t: 'ציוד מגן אישי', b: ['חובה לחבוש קסדה עם רצועת סנטר בכל שטח האתר', 'נעלי בטיחות ואפוד זוהר לאורך כל יום העבודה', 'משקפי מגן, כפפות ואטמי אוזניים לפי סוג העבודה'] },
    height: { t: 'עבודה בגובה', b: ['עבודה מעל 2 מטר רק עם הסמכה לעבודה בגובה', 'רתמת בטיחות מחוברת לנקודת עיגון תקינה בכל זמן', 'לבדוק פיגום או סולם לפני עלייה — אין לעלות על פיגום ללא תווית בדיקה'] },
    openings: { t: 'פתחים ומעקות', b: ['כל פתח ברצפה חייב להיות מכוסה או מגודר', 'אין להסיר מעקה או כיסוי בלי אישור מנהל העבודה', 'לדווח מיד על מעקה פגום או חסר'] },
    housekeeping: { t: 'סדר וניקיון', b: ['לשמור על מעברים ודרכי מילוט פנויים', 'לפנות פסולת וחומרים בסוף כל יום עבודה', 'לאחסן חומרים בצורה יציבה, הרחק משולי קומה ומפתחים'] },
    coordination: { t: 'תיאום קבלנים', b: ['אין לעבוד מתחת או מעל צוות אחר בלי תיאום', 'עבודות חמות, הרמות ועבודות מסוכנות — רק באישור מנהל העבודה', 'לדווח למנהל העבודה על כל שינוי באזור העבודה'] },
    tools: { t: 'שימוש בטוח בכלי עבודה', b: ['להשתמש רק בכלים תקינים עם המגנים במקומם', 'לבדוק כבלים ותקעים לפני שימוש — אין להשתמש בכבל פגוע', 'לנתק כלי מהחשמל לפני החלפת דיסק, מקדח או ניקוי'] },
  },
  en: {
    ppe: { t: 'Personal protective equipment', b: ['A helmet with chin strap is mandatory everywhere on site', 'Safety shoes and a high-visibility vest throughout the working day', 'Safety glasses, gloves and earplugs according to the type of work'] },
    height: { t: 'Working at height', b: ['Work above 2 meters only with a valid working-at-height certificate', 'Safety harness attached to a sound anchor point at all times', 'Check the scaffold or ladder before climbing — do not climb a scaffold without an inspection tag'] },
    openings: { t: 'Openings and guardrails', b: ['Every floor opening must be covered or fenced', "Do not remove a guardrail or cover without the foreman's approval", 'Report a damaged or missing guardrail immediately'] },
    housekeeping: { t: 'Order and cleanliness', b: ['Keep walkways and escape routes clear', 'Remove waste and materials at the end of every working day', 'Store materials stably, away from slab edges and openings'] },
    coordination: { t: 'Contractor coordination', b: ['Do not work above or below another crew without coordination', "Hot work, lifting and hazardous work — only with the foreman's approval", 'Report any change in the work area to the foreman'] },
    tools: { t: 'Safe use of tools', b: ['Use only tools in good condition with guards in place', 'Check cables and plugs before use — do not use a damaged cable', 'Unplug the tool before changing a disc or drill bit, or cleaning'] },
  },
  ar: {
    ppe: { t: 'معدات الحماية الشخصية', b: ['يجب ارتداء الخوذة مع حزام الذقن في جميع أنحاء الموقع', 'حذاء السلامة والسترة العاكسة طوال يوم العمل', 'نظارات واقية وقفازات وسدادات أذن حسب نوع العمل'] },
    height: { t: 'العمل على ارتفاع', b: ['العمل فوق 2 متر فقط مع شهادة العمل على ارتفاع', 'حزام الأمان مربوط بنقطة تثبيت سليمة في كل الأوقات', 'افحص السقالة أو السلم قبل الصعود — لا تصعد على سقالة بدون بطاقة فحص'] },
    openings: { t: 'الفتحات والدرابزين', b: ['كل فتحة في الأرضية يجب أن تكون مغطاة أو مسيّجة', 'لا تُزِل درابزيناً أو غطاءً بدون إذن مدير العمل', 'أبلغ فوراً عن درابزين تالف أو مفقود'] },
    housekeeping: { t: 'الترتيب والنظافة', b: ['حافظ على الممرات وطرق الإخلاء خالية', 'أزل النفايات والمواد في نهاية كل يوم عمل', 'خزّن المواد بشكل ثابت بعيداً عن حواف الطوابق والفتحات'] },
    coordination: { t: 'التنسيق بين المقاولين', b: ['لا تعمل تحت أو فوق فريق آخر بدون تنسيق', 'الأعمال الساخنة والرفع والأعمال الخطرة — فقط بإذن مدير العمل', 'أبلغ مدير العمل عن أي تغيير في منطقة العمل'] },
    tools: { t: 'الاستخدام الآمن لأدوات العمل', b: ['استخدم فقط أدوات سليمة مع واقياتها في مكانها', 'افحص الكوابل والقوابس قبل الاستخدام — لا تستخدم كابلاً تالفاً', 'افصل الأداة عن الكهرباء قبل تغيير القرص أو المثقاب أو التنظيف'] },
  },
  ru: {
    ppe: { t: 'Средства индивидуальной защиты', b: ['Каска с подбородочным ремнём обязательна на всей территории объекта', 'Защитная обувь и светоотражающий жилет в течение всего рабочего дня', 'Защитные очки, перчатки и беруши — в зависимости от вида работ'] },
    height: { t: 'Работа на высоте', b: ['Работа выше 2 метров — только при наличии допуска к работе на высоте', 'Страховочная привязь всегда закреплена за исправную точку анкеровки', 'Проверьте леса или лестницу перед подъёмом — не поднимайтесь на леса без бирки проверки'] },
    openings: { t: 'Проёмы и ограждения', b: ['Каждый проём в перекрытии должен быть закрыт или огорожен', 'Не снимайте ограждение или крышку без разрешения прораба', 'Немедленно сообщайте о повреждённом или отсутствующем ограждении'] },
    housekeeping: { t: 'Порядок и чистота', b: ['Держите проходы и пути эвакуации свободными', 'Убирайте мусор и материалы в конце каждого рабочего дня', 'Складируйте материалы устойчиво, вдали от краёв перекрытий и проёмов'] },
    coordination: { t: 'Координация подрядчиков', b: ['Не работайте под или над другой бригадой без согласования', 'Огневые работы, подъём грузов и опасные работы — только с разрешения прораба', 'Сообщайте прорабу о любых изменениях в зоне работ'] },
    tools: { t: 'Безопасное использование инструментов', b: ['Используйте только исправные инструменты с установленными защитными кожухами', 'Проверяйте кабели и вилки перед работой — не используйте повреждённый кабель', 'Отключайте инструмент от сети перед заменой диска, сверла или чисткой'] },
  },
  ro: {
    ppe: { t: 'Echipament individual de protecție', b: ['Casca cu bărbie este obligatorie pe tot șantierul', 'Bocanci de protecție și vestă reflectorizantă pe toată durata zilei de lucru', 'Ochelari de protecție, mănuși și antifoane, în funcție de tipul lucrării'] },
    height: { t: 'Lucrul la înălțime', b: ['Lucrul peste 2 metri doar cu autorizare pentru lucru la înălțime', 'Hamul de siguranță prins permanent de un punct de ancorare sigur', 'Verificați schela sau scara înainte de urcare — nu urcați pe o schelă fără etichetă de verificare'] },
    openings: { t: 'Goluri și balustrade', b: ['Orice gol în planșeu trebuie acoperit sau împrejmuit', 'Nu îndepărtați o balustradă sau un capac fără aprobarea șefului de lucrări', 'Raportați imediat o balustradă deteriorată sau lipsă'] },
    housekeeping: { t: 'Ordine și curățenie', b: ['Păstrați libere căile de acces și de evacuare', 'Îndepărtați deșeurile și materialele la sfârșitul fiecărei zile de lucru', 'Depozitați materialele stabil, departe de marginile planșeului și de goluri'] },
    coordination: { t: 'Coordonarea antreprenorilor', b: ['Nu lucrați sub sau deasupra altei echipe fără coordonare', 'Lucrări cu foc, ridicări de sarcini și lucrări periculoase — doar cu aprobarea șefului de lucrări', 'Raportați șefului de lucrări orice schimbare în zona de lucru'] },
    tools: { t: 'Utilizarea în siguranță a sculelor', b: ['Folosiți doar scule în stare bună, cu apărătorile montate', 'Verificați cablurile și ștecherele înainte de utilizare — nu folosiți un cablu deteriorat', 'Deconectați scula de la curent înainte de a schimba discul, burghiul sau de a o curăța'] },
  },
  hi: {
    ppe: { t: 'व्यक्तिगत सुरक्षा उपकरण', b: ['पूरी साइट पर ठुड्डी के पट्टे वाला हेलमेट पहनना अनिवार्य है', 'पूरे कार्य दिवस में सेफ्टी जूते और रिफ्लेक्टिव जैकेट पहनें', 'काम के प्रकार के अनुसार सुरक्षा चश्मा, दस्ताने और कान के प्लग पहनें'] },
    height: { t: 'ऊँचाई पर काम', b: ['2 मीटर से ऊपर काम केवल ऊँचाई पर काम के प्रमाणपत्र के साथ करें', 'सेफ्टी हार्नेस हमेशा मज़बूत एंकर पॉइंट से जुड़ा रहे', 'चढ़ने से पहले मचान या सीढ़ी की जाँच करें — बिना जाँच टैग वाले मचान पर न चढ़ें'] },
    openings: { t: 'खुले स्थान और रेलिंग', b: ['फर्श का हर खुला स्थान ढका हुआ या घेरा हुआ होना चाहिए', 'फोरमैन की अनुमति के बिना रेलिंग या ढक्कन न हटाएँ', 'टूटी या गायब रेलिंग की तुरंत सूचना दें'] },
    housekeeping: { t: 'व्यवस्था और सफ़ाई', b: ['रास्ते और निकास मार्ग खाली रखें', 'हर कार्य दिवस के अंत में कचरा और सामग्री हटाएँ', 'सामग्री को स्थिर रूप से, फर्श के किनारों और खुले स्थानों से दूर रखें'] },
    coordination: { t: 'ठेकेदारों के बीच तालमेल', b: ['बिना तालमेल के किसी दूसरी टीम के नीचे या ऊपर काम न करें', 'वेल्डिंग/कटिंग, भारी सामान उठाना और खतरनाक काम — केवल फोरमैन की अनुमति से', 'कार्य क्षेत्र में किसी भी बदलाव की सूचना फोरमैन को दें'] },
    tools: { t: 'औज़ारों का सुरक्षित उपयोग', b: ['केवल ठीक हालत वाले औज़ार, गार्ड लगे हुए, इस्तेमाल करें', 'उपयोग से पहले तार और प्लग जाँचें — कटी हुई तार इस्तेमाल न करें', 'डिस्क या ड्रिल बदलने या सफ़ाई से पहले औज़ार को बिजली से निकालें'] },
  },
  si: {
    ppe: { t: 'පුද්ගලික ආරක්ෂක උපකරණ', b: ['වැඩබිම පුරාම නිකට පටිය සහිත හෙල්මට් පැළඳීම අනිවාර්යයි', 'මුළු වැඩ දිනය පුරාම ආරක්ෂිත සපත්තු සහ පරාවර්තක ජැකට් පැළඳිය යුතුයි', 'වැඩේ ස්වභාවය අනුව ආරක්ෂිත කණ්ණාඩි, අත්වැසුම් සහ කන් ආවරණ පැළඳිය යුතුයි'] },
    height: { t: 'උසක වැඩ කිරීම', b: ['මීටර් 2ට වඩා උසින් වැඩ කළ හැක්කේ උසක වැඩ කිරීමේ අවසරය ඇත්නම් පමණි', 'ආරක්ෂිත පටිය (හාර්නස්) සෑම විටම ශක්තිමත් රැඳවුම් ස්ථානයකට සම්බන්ධ කර තිබිය යුතුයි', 'නැගීමට පෙර පලංචිය හෝ ඉණිමඟ පරීක්ෂා කරන්න — පරීක්ෂණ ලේබලයක් නැති පලංචියකට නොනඟින්න'] },
    openings: { t: 'විවරයන් සහ වැටවල්', b: ['බිමේ ඇති සෑම විවරයක්ම වසා හෝ වට කර තිබිය යුතුයි', 'වැඩ කළමනාකරුගේ අවසරයකින් තොරව වැටක් හෝ ආවරණයක් ඉවත් නොකරන්න', 'හානි වූ හෝ නැති වැටක් ගැන වහාම දන්වන්න'] },
    housekeeping: { t: 'පිළිවෙල සහ පිරිසිදුකම', b: ['මංපෙත් සහ හදිසි පිටවීමේ මාර්ග හිස්ව තබා ගන්න', 'සෑම වැඩ දිනයක් අවසානයේම අපද්‍රව්‍ය සහ ද්‍රව්‍ය ඉවත් කරන්න', 'ද්‍රව්‍ය ස්ථාවරව, තට්ටුවේ දාරවලින් සහ විවරවලින් ඈතින් ගබඩා කරන්න'] },
    coordination: { t: 'කොන්ත්‍රාත්කරුවන් අතර සම්බන්ධීකරණය', b: ['සම්බන්ධීකරණයකින් තොරව වෙනත් කණ්ඩායමකට යටින් හෝ ඉහළින් වැඩ නොකරන්න', 'වෑල්ඩින්, බර එසවීම සහ අනතුරුදායක වැඩ — වැඩ කළමනාකරුගේ අවසරය ඇතිව පමණි', 'වැඩ කරන ප්‍රදේශයේ ඕනෑම වෙනසක් ගැන වැඩ කළමනාකරුට දන්වන්න'] },
    tools: { t: 'උපකරණ ආරක්ෂිතව භාවිතය', b: ['ආරක්ෂක ආවරණ සවි කළ, හොඳ තත්ත්වයේ උපකරණ පමණක් භාවිත කරන්න', 'භාවිතයට පෙර කේබල් සහ ප්ලග් පරීක්ෂා කරන්න — හානි වූ කේබලයක් භාවිත නොකරන්න', 'තැටිය හෝ බිට් එක මාරු කිරීමට හෝ පිරිසිදු කිරීමට පෙර විදුලියෙන් ගලවන්න'] },
  },
  zh: {
    ppe: { t: '个人防护装备', b: ['在整个工地必须佩戴系好下颏带的安全帽', '整个工作日都要穿安全鞋和反光背心', '根据工作类型佩戴护目镜、手套和耳塞'] },
    height: { t: '高处作业', b: ['只有持有高处作业证书才能在2米以上高度作业', '安全带必须始终系在牢固可靠的锚固点上', '攀爬前检查脚手架或梯子——不要攀登没有检查标签的脚手架'] },
    openings: { t: '洞口和护栏', b: ['楼板上的每个洞口都必须盖住或围起来', '未经工长批准，不得拆除护栏或盖板', '发现护栏损坏或缺失，立即报告'] },
    housekeeping: { t: '整理和清洁', b: ['保持通道和疏散路线畅通', '每个工作日结束时清理垃圾和材料', '材料要稳固堆放，远离楼层边缘和洞口'] },
    coordination: { t: '承包商之间的协调', b: ['未经协调，不得在其他班组的上方或下方作业', '动火作业、吊装和危险作业——必须经工长批准', '工作区域的任何变化都要报告工长'] },
    tools: { t: '安全使用工具', b: ['只使用状况良好、防护罩齐全的工具', '使用前检查电缆和插头——不要使用损坏的电缆', '更换切割片、钻头或清洁前，先拔掉电源'] },
  },
};

/* ---------- כלים ---------- */

const TZ = 'Asia/Jerusalem';

function todayIL() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date()); // YYYY-MM-DD
}
function nowTimeIL() {
  return new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
}
function fmtDate(iso) {
  if (!iso) return '';
  const [y, m, d] = String(iso).slice(0, 10).split('-');
  return `${d}.${m}.${y}`;
}
function fmtTime(t) { return t ? String(t).slice(0, 5) : ''; }
function fmtDateTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(d);
  const g = k => p.find(x => x.type === k)?.value || '';
  return `${g('day')}.${g('month')}.${g('year')} ${g('hour')}:${g('minute')}:${g('second')}`;
}
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function $(sel, root = document) { return root.querySelector(sel); }
function $$(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }

function isConfigured() {
  const c = window.APP_CONFIG || {};
  return c.SUPABASE_URL && !c.SUPABASE_URL.includes('YOUR-') && c.SUPABASE_ANON_KEY && !c.SUPABASE_ANON_KEY.includes('YOUR-');
}
function makeClient() {
  const c = window.APP_CONFIG;
  return window.supabase.createClient(c.SUPABASE_URL, c.SUPABASE_ANON_KEY);
}

/* דחיסת תמונה לפני שליחה (≈ 30–60KB) */
function compressImage(file, max = 520, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', quality));
    };
    img.onerror = e => { URL.revokeObjectURL(url); reject(e); };
    img.src = url;
  });
}

/* ---------- משטח חתימה באצבע ---------- */
class SigPad {
  constructor(canvas) {
    this.c = canvas; this.ctx = canvas.getContext('2d'); this.empty = true;
    canvas.style.touchAction = 'none';
    let drawing = false, last = null;
    const pos = e => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (!this.c.width) this.resize();
      drawing = true; try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      last = pos(e);
      this.ctx.beginPath(); this.ctx.arc(last.x, last.y, 1.3, 0, Math.PI * 2); this.ctx.fill();
      this.empty = false;
    });
    canvas.addEventListener('pointermove', e => {
      if (!drawing) return;
      const p = pos(e);
      this.ctx.beginPath(); this.ctx.moveTo(last.x, last.y); this.ctx.lineTo(p.x, p.y); this.ctx.stroke();
      last = p;
    });
    ['pointerup', 'pointercancel'].forEach(ev => canvas.addEventListener(ev, () => { drawing = false; }));
    window.addEventListener('resize', () => { if (this.empty) this.resize(); });
    requestAnimationFrame(() => this.resize());
  }
  resize() {
    const r = this.c.getBoundingClientRect();
    if (!r.width) return;
    const d = window.devicePixelRatio || 1;
    this.c.width = Math.round(r.width * d); this.c.height = Math.round(r.height * d);
    const x = this.ctx;
    x.setTransform(d, 0, 0, d, 0, 0);
    x.lineWidth = 2.6; x.lineCap = 'round'; x.lineJoin = 'round';
    x.strokeStyle = '#0b2545'; x.fillStyle = '#0b2545';
    this.empty = true;
  }
  clear() { this.resize(); }
  isEmpty() { return this.empty; }
  toDataURL() {
    const w = 500, h = Math.round(500 * this.c.height / this.c.width) || 200;
    const t = document.createElement('canvas'); t.width = w; t.height = h;
    t.getContext('2d').drawImage(this.c, 0, 0, w, h);
    return t.toDataURL('image/png');
  }
}

/* רכיב טופס חתימה משותף (משמש גם את הפועל וגם את החתימות הרצופות אצל המנהל) */
function signFormHTML(T, opts = {}) {
  return `
  <label class="fld"><span>${esc(T.fullName)}</span><input name="full_name" autocomplete="name" maxlength="80"></label>
  <label class="fld"><span>${esc(T.contractor)}</span><input name="contractor" maxlength="80"></label>
  ${opts.tradeSelect ? `<label class="fld"><span>${esc(T.trade)}</span><select name="trade"><option value="">—</option>${TRADE_KEYS.map(k => `<option value="${k}">${TRADE_ICONS[k]} ${esc(tradeName(k, 'he'))}</option>`).join('')}</select></label>` : ''}
  <label class="fld"><span>${esc(T.phone)}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" dir="ltr" placeholder="05X-XXXXXXX"></label>
  <div class="fld"><span>${esc(T.photo)}</span>
    <div class="photo-box">
      <img class="photo-preview" alt="" hidden>
      <label class="btn btn-outline photo-btn">📷 <span class="photo-label">${esc(T.takePhoto)}</span>
        <input type="file" accept="image/*" capture="user" hidden name="photo_file">
      </label>
    </div>
  </div>
  <div class="fld"><span>${esc(T.sign)}</span>
    <div class="sig-wrap"><canvas class="sig"></canvas><div class="sig-hint">${esc(T.signHere)}</div></div>
    <button type="button" class="btn btn-link sig-clear">${esc(T.clear)}</button>
  </div>
  <label class="check"><input type="checkbox" name="attended"> <span>${esc(T.attended)}</span></label>
  <div class="form-err" hidden></div>`;
}

function bindSignForm(root, T) {
  const pad = new SigPad($('canvas.sig', root));
  const hint = $('.sig-hint', root);
  $('canvas.sig', root).addEventListener('pointerdown', () => { hint.hidden = true; });
  $('.sig-clear', root).onclick = () => { pad.clear(); hint.hidden = false; };
  let photo = null;
  const fileIn = $('input[name=photo_file]', root), prev = $('.photo-preview', root);
  fileIn.onchange = async () => {
    const f = fileIn.files[0]; if (!f) return;
    try {
      photo = await compressImage(f);
      prev.src = photo; prev.hidden = false;
      $('.photo-label', root).textContent = T.retake;
    } catch (_) { photo = null; }
  };
  const errBox = $('.form-err', root);
  return {
    pad,
    showError(msg) { errBox.textContent = msg; errBox.hidden = !msg; if (msg) errBox.scrollIntoView({ block: 'center', behavior: 'smooth' }); },
    collect() {
      const full_name = $('input[name=full_name]', root).value.trim().replace(/\s+/g, ' ');
      const contractor = $('input[name=contractor]', root).value.trim();
      const attended = $('input[name=attended]', root).checked;
      const phone = ($('input[name=phone]', root).value || '').trim().replace(/\s+/g, ' ');
      const tsel = $('select[name=trade]', root);
      const trade = tsel ? tsel.value : null;
      if (full_name.length < 2) return { error: T.errName };
      if (!contractor) return { error: T.errContractor };
      if (tsel && !trade) return { error: T.errTrade || T.chooseTrade };
      if (phone && !/^[+0-9][0-9 ()-]{6,19}$/.test(phone)) return { error: T.errPhone };
      if (!photo) return { error: T.errPhoto };
      if (pad.isEmpty()) return { error: T.errSign };
      if (!attended) return { error: T.errAttended };
      return { full_name, contractor, attended, photo, signature: pad.toDataURL(), phone: phone || null, trade: trade || null };
    },
    reset(keepContractor = false) {
      $('input[name=full_name]', root).value = '';
      if (!keepContractor) { $('input[name=contractor]', root).value = ''; const ts = $('select[name=trade]', root); if (ts) ts.value = ''; }
      $('input[name=phone]', root).value = '';
      $('input[name=attended]', root).checked = false; fileIn.value = '';
      photo = null; prev.hidden = true; prev.removeAttribute('src');
      $('.photo-label', root).textContent = T.takePhoto;
      pad.clear(); hint.hidden = false; errBox.hidden = true;
    },
  };
}

/* ---------- רשימת נושאים מאוחדת: מובנים + מהספרייה האישית ---------- */
const LANG_CODES_TR = ['en', 'ar', 'ru', 'ro', 'hi', 'si', 'zh'];
const GTX_CODE = { zh: 'zh-CN' };
// סרטוני אנימציה לנושאים המובנים — videos/<שפה>/<נושא>.mp4 (+ ‎.jpg לתמונת פתיחה)
// שפה בלי סרטונים מקבלת את הסרטון באנגלית (עם ציון לכך)
const VIDEO_LANGS = ['he', 'en', 'ar', 'ru'];
const VIDEO_VER = '20261129';
function topicVideo(key, lang) {
  if (!TOPIC_KEYS.includes(key)) return null;
  const vl = VIDEO_LANGS.includes(lang) ? lang : 'en';
  const base = `videos/${vl}/${key}`;
  return { src: `${base}.mp4?v=${VIDEO_VER}`, poster: `${base}.jpg?v=${VIDEO_VER}`, lang: vl, fallback: vl !== lang };
}
function topicVideoHTML(v) {
  if (!v) return '';
  const L = LANGS.find(l => l.code === v.lang);
  return `<div class="topic-video-wrap">
    <video class="topic-video" controls playsinline preload="none" poster="${v.poster}"><source src="${v.src}" type="video/mp4"></video>
    ${v.fallback ? `<div class="small muted">🎬 ${esc(L ? L.name : v.lang)}</div>` : ''}
  </div>`;
}

function tradeName(key, lang = 'he') {
  if (!key) return '';
  const L = (typeof TRADES !== 'undefined') && (TRADES[lang] || TRADES.he);
  return (L && L[key] && L[key].t) || key;
}
/* trade: null = פועל בלי מקצוע, '*' = תצוגת מנהל (הכל), אחרת מפתח מקצוע */
function briefingTopicList(b, lang = 'he', trade = null) {
  const out = [];
  // מזג אוויר — ראשון, לפני הכל (זה "היום")
  (b.custom_topics || []).filter(ct => ct && ct.weather && ct.he).forEach(ct => {
    const tr = ct[lang];
    const ok = tr && tr.t && Array.isArray(tr.b);
    const L = ok ? tr : ct.he;
    out.push({ icon: ct.icon || WEATHER_ICONS[ct.weather] || '🌦️', t: L.t, b: L.b || [], custom: true, weather: ct.weather, trades: [], fallback: !ok && lang !== 'he' });
  });
  if (trade && trade !== '*' && b.trade_topics !== false && TRADES.he[trade] && TRADES.he[trade].b.length) {
    const L = (TRADES[lang] || TRADES.he)[trade];
    out.push({ icon: TRADE_ICONS[trade], t: L.t, b: L.b, custom: false, tradeTopic: true });
  }
  (b.topics || []).filter(k => TOPICS.he[k]).forEach(k => {
    const L = (TOPICS[lang] || TOPICS.he)[k];
    out.push({ key: k, icon: TOPIC_ICONS[k], t: L.t, b: L.b, custom: false, video: topicVideo(k, lang) });
  });
  (b.custom_topics || []).forEach(ct => {
    if (!ct || !ct.he || ct.weather) return;
    const trades = Array.isArray(ct.trades) ? ct.trades : [];
    if (trades.length && trade !== '*' && !trades.includes(trade)) return;
    const tr = ct[lang];
    const ok = tr && tr.t && Array.isArray(tr.b);
    const L = ok ? tr : ct.he;
    out.push({ icon: '📄', t: L.t, b: L.b || [], custom: true, trades, fallback: !ok && lang !== 'he' });
  });
  return out;
}

/* ---------- מקצועות: תדריך מובנה לכל מקצוע ב-8 שפות ---------- */
const TRADE_KEYS = ["structure", "rebar", "electric", "plumbing", "plaster", "tiling", "drywall", "glazing", "waterproof", "welding", "crane", "general", "other"];
const TRADE_ICONS = {"structure": "🧱", "rebar": "🔩", "electric": "⚡", "plumbing": "🚰", "plaster": "🎨", "tiling": "🔲", "drywall": "📐", "glazing": "🪟", "waterproof": "💧", "welding": "🔥", "crane": "🏗️", "general": "👷", "other": "❔"};
const TRADES = {
  he: {
    structure: { t: "שלד וטפסנות", b: ["לבדוק יציבות טפסים ותמוכות לפני היציקה ובמהלכה", "אין לעמוד מתחת לדלי בטון או מטען מורם", "בשולי תקרה לעבוד רק עם מעקה או רתמה מחוברת"] },
    rebar: { t: "ברזלנות", b: ["לכסות קצוות ברזל בולטים בכיפות מגן", "כפפות עבודה ומשקפי מגן בעת חיתוך וכיפוף", "לא להרים לבד מוטות ארוכים או כבדים — לעבוד בזוגות"] },
    electric: { t: "חשמל", b: ["לעבוד רק על מתקן מנותק — נעילה וסימון לפני תחילת העבודה", "להשתמש בכלים מבודדים ולבדוק היעדר מתח לפני נגיעה", "כבלים זמניים מוגבהים ומוגנים, לוח עם מפסק פחת תקין"] },
    plumbing: { t: "אינסטלציה", b: ["לעבוד בתעלות ובחפירות רק כשהן מדופנות או משופעות", "אוורור בעבודה עם דבקים וממסים — אין אש גלויה בסביבה", "לסגור מגופים ולשחרר לחץ לפני פירוק צנרת"] },
    plaster: { t: "טיח וצבע", b: ["פיגום או במה תקינים עם מעקות — לא לעבוד על חזיתות מסולם", "מסכה ואוורור בעבודה עם צבעים, ממסים ושפכטל", "משקפי מגן בעת התזת טיח ועבודה מעל הראש"] },
    tiling: { t: "ריצוף וחיפוי", b: ["מסכת אבק ומשקפי מגן בחיתוך אריחים — עדיף חיתוך רטוב", "ברכיות ותנוחת עבודה נכונה; הרמת שקים בזוגות", "לפנות שאריות ולשמור על רצפה יבשה למניעת החלקה"] },
    drywall: { t: "גבס", b: ["במות ופיגומים ניידים עם בלמים נעולים ומעקות", "משקפי מגן ומסכה בעת חיתוך ושיוף", "להרים לוחות גבס בזוגות ולאחסן אותם יציבים ושוכבים"] },
    glazing: { t: "אלומיניום וזגגות", b: ["התקנת חלונות בפתחי חזית רק עם רתמה מחוברת", "להעביר זכוכיות עם כפפות חסינות חיתוך, בזוגות או עם ואקום", "לגדר את האזור שמתחת לעבודה בחזית"] },
    waterproof: { t: "איטום", b: ["בעבודה על גג — מעקה היקפי או רתמה מחוברת", "מבער גז: מטף זמין, בדיקת צנרת וסגירת הבלון בסיום", "כפפות ואוורור בעבודה עם חומרי איטום וממסים"] },
    welding: { t: "ריתוך ומסגרות", b: ["היתר לעבודה בחום ומטף זמין ליד עמדת העבודה", "מסכת ריתוך, כפפות וביגוד מגן; מחיצה להגנה על אחרים", "לפנות חומרים דליקים מהאזור ולבדוק אותו בסיום העבודה"] },
    crane: { t: "עגורן ואתתות", b: ["הרמה רק עם אתת מוסמך וקשר רציף עם מפעיל העגורן", "לבדוק אביזרי הרמה לפני שימוש — אין להשתמש באביזר פגום", "אסור לעמוד או לעבור מתחת למטען תלוי"] },
    general: { t: "עבודה כללית / עוזר", b: ["לבצע רק את המשימה שקיבלת ממנהל העבודה", "הרמה נכונה — ברכיים כפופות וגב ישר, מטען כבד בזוגות", "לא להפעיל ציוד או כלי שלא הוסמכת להפעיל"] },
    other: { t: "אחר", b: [] },
  },
  en: {
    structure: { t: "Structure & formwork", b: ["Check stability of formwork and props before and during pouring", "Do not stand under a concrete bucket or a lifted load", "Work at slab edges only with a guardrail or an attached harness"] },
    rebar: { t: "Rebar work", b: ["Cover protruding rebar ends with protective caps", "Work gloves and safety glasses when cutting and bending", "Do not lift long or heavy bars alone — work in pairs"] },
    electric: { t: "Electrical work", b: ["Work only on de-energized installations — lock out and tag before starting", "Use insulated tools and test for absence of voltage before touching", "Temporary cables raised and protected, panel with a working RCD"] },
    plumbing: { t: "Plumbing", b: ["Work in trenches and excavations only when shored or sloped", "Ventilate when using glues and solvents — no open flames nearby", "Close valves and release pressure before dismantling pipes"] },
    plaster: { t: "Plaster & paint", b: ["Use a sound scaffold or platform with guardrails — do not work on façades from a ladder", "Mask and ventilation when working with paints, solvents and filler", "Safety glasses when spraying plaster and working overhead"] },
    tiling: { t: "Tiling & cladding", b: ["Dust mask and safety glasses when cutting tiles — wet cutting preferred", "Knee pads and correct working posture; lift bags in pairs", "Clear offcuts and keep the floor dry to prevent slipping"] },
    drywall: { t: "Drywall", b: ["Mobile platforms and scaffolds with locked brakes and guardrails", "Safety glasses and mask when cutting and sanding", "Lift drywall boards in pairs and store them stable and flat"] },
    glazing: { t: "Aluminium & glazing", b: ["Install windows in façade openings only with an attached harness", "Carry glass with cut-resistant gloves, in pairs or with vacuum lifters", "Fence off the area below façade work"] },
    waterproof: { t: "Waterproofing", b: ["On roofs — perimeter guardrail or attached harness", "Gas torch: extinguisher at hand, check hoses and close the cylinder when done", "Gloves and ventilation when working with sealants and solvents"] },
    welding: { t: "Welding & metalwork", b: ["Hot-work permit and an extinguisher next to the workstation", "Welding mask, gloves and protective clothing; screen to protect others", "Remove flammable materials from the area and check it after finishing"] },
    crane: { t: "Crane & signalling", b: ["Lift only with a certified signaller and constant contact with the crane operator", "Inspect lifting gear before use — do not use damaged gear", "Never stand or walk under a suspended load"] },
    general: { t: "General labour / helper", b: ["Do only the task the foreman gave you", "Lift correctly — bend your knees, keep your back straight, heavy loads in pairs", "Do not operate equipment or tools you are not certified for"] },
    other: { t: "Other", b: [] },
  },
  ar: {
    structure: { t: "الهيكل والقوالب", b: ["افحص ثبات القوالب والدعامات قبل الصب وأثناءه", "لا تقف تحت دلو الخرسانة أو تحت حمولة مرفوعة", "اعمل على حواف السقف فقط مع درابزين أو حزام أمان مربوط"] },
    rebar: { t: "أعمال الحديد", b: ["غطِّ أطراف الحديد البارزة بأغطية حماية", "قفازات عمل ونظارات واقية عند القص والثني", "لا ترفع القضبان الطويلة أو الثقيلة وحدك — اعمل مع زميل"] },
    electric: { t: "أعمال الكهرباء", b: ["العمل فقط على منشأة مفصولة عن الكهرباء — قفل ووضع إشارة قبل البدء", "استخدم أدوات معزولة وتأكد من عدم وجود جهد قبل اللمس", "الكوابل المؤقتة مرفوعة ومحمية، ولوحة مع قاطع تسرب سليم"] },
    plumbing: { t: "أعمال السباكة", b: ["اعمل في الخنادق والحفريات فقط إذا كانت مدعّمة أو مائلة", "تهوية عند استخدام الغراء والمذيبات — لا لهب مكشوف بالقرب", "أغلق المحابس وفرّغ الضغط قبل فك الأنابيب"] },
    plaster: { t: "القصارة والدهان", b: ["سقالة أو منصة سليمة مع درابزين — لا تعمل على الواجهات من سلم", "كمامة وتهوية عند العمل بالدهانات والمذيبات والمعجون", "نظارات واقية عند رش القصارة والعمل فوق الرأس"] },
    tiling: { t: "البلاط والتكسية", b: ["كمامة غبار ونظارات واقية عند قص البلاط — يُفضّل القص المبلل", "واقيات ركبة ووضعية عمل صحيحة؛ رفع الأكياس مع زميل", "أزل البقايا وحافظ على الأرضية جافة لمنع الانزلاق"] },
    drywall: { t: "الجبس", b: ["منصات وسقالات متنقلة مع فرامل مقفلة ودرابزين", "نظارات واقية وكمامة عند القص والصنفرة", "ارفع ألواح الجبس مع زميل وخزّنها بشكل ثابت ومسطح"] },
    glazing: { t: "الألمنيوم والزجاج", b: ["تركيب الشبابيك في فتحات الواجهة فقط مع حزام أمان مربوط", "انقل الزجاج بقفازات مقاومة للقطع، مع زميل أو برافعة شفط", "سيّج المنطقة تحت أعمال الواجهة"] },
    waterproof: { t: "العزل", b: ["على السطح — درابزين محيطي أو حزام أمان مربوط", "شعلة الغاز: طفاية قريبة، فحص الخراطيم وإغلاق الأسطوانة عند الانتهاء", "قفازات وتهوية عند العمل بمواد العزل والمذيبات"] },
    welding: { t: "اللحام والحدادة", b: ["تصريح أعمال ساخنة وطفاية حريق بجانب مكان العمل", "قناع لحام وقفازات وملابس واقية؛ حاجز لحماية الآخرين", "أزل المواد القابلة للاشتعال من المنطقة وافحصها بعد الانتهاء"] },
    crane: { t: "الرافعة والإشارات", b: ["الرفع فقط مع مُؤشِّر مؤهَّل واتصال دائم مع مشغّل الرافعة", "افحص معدات الرفع قبل الاستخدام — لا تستخدم معدات تالفة", "ممنوع الوقوف أو المرور تحت حمولة معلّقة"] },
    general: { t: "عمل عام / مساعد", b: ["اعمل فقط في المهمة التي أعطاك إياها مدير العمل", "ارفع بشكل صحيح — اثنِ الركبتين وظهرك مستقيم، والحمل الثقيل مع زميل", "لا تشغّل معدات أو أدوات غير مؤهَّل لتشغيلها"] },
    other: { t: "أخرى", b: [] },
  },
  ru: {
    structure: { t: "Каркас и опалубка", b: ["Проверяйте устойчивость опалубки и стоек до и во время бетонирования", "Не стойте под бадьёй с бетоном или поднятым грузом", "У края перекрытия работайте только с ограждением или пристёгнутой страховкой"] },
    rebar: { t: "Арматурные работы", b: ["Закрывайте торчащие концы арматуры защитными колпачками", "Рабочие перчатки и защитные очки при резке и гибке", "Не поднимайте длинные или тяжёлые прутки в одиночку — работайте вдвоём"] },
    electric: { t: "Электромонтажные работы", b: ["Работайте только на обесточенной установке — блокировка и маркировка перед началом", "Используйте изолированный инструмент и проверяйте отсутствие напряжения перед касанием", "Временные кабели подняты и защищены, щит с исправным УЗО"] },
    plumbing: { t: "Сантехнические работы", b: ["Работайте в траншеях и котлованах только при креплении стенок или откосах", "Проветривайте при работе с клеями и растворителями — без открытого огня рядом", "Закройте вентили и сбросьте давление перед разборкой труб"] },
    plaster: { t: "Штукатурка и покраска", b: ["Исправные леса или подмости с ограждением — не работайте на фасадах с лестницы", "Респиратор и проветривание при работе с красками, растворителями и шпаклёвкой", "Защитные очки при набрызге штукатурки и работе над головой"] },
    tiling: { t: "Плитка и облицовка", b: ["Пылезащитная маска и очки при резке плитки — лучше мокрая резка", "Наколенники и правильная рабочая поза; мешки поднимайте вдвоём", "Убирайте обрезки и держите пол сухим, чтобы не поскользнуться"] },
    drywall: { t: "Гипсокартон", b: ["Передвижные подмости и леса с заблокированными тормозами и ограждением", "Защитные очки и маска при резке и шлифовке", "Поднимайте листы гипсокартона вдвоём и храните их устойчиво, лёжа"] },
    glazing: { t: "Алюминий и остекление", b: ["Монтаж окон в фасадных проёмах только с пристёгнутой страховкой", "Переносите стекло в перчатках от порезов, вдвоём или вакуумными присосками", "Оградите зону под работами на фасаде"] },
    waterproof: { t: "Гидроизоляция", b: ["На кровле — ограждение по периметру или пристёгнутая страховка", "Газовая горелка: огнетушитель рядом, проверка шлангов, закрыть баллон по окончании", "Перчатки и проветривание при работе с изоляционными материалами и растворителями"] },
    welding: { t: "Сварка и металлоконструкции", b: ["Наряд-допуск на огневые работы и огнетушитель рядом с рабочим местом", "Сварочная маска, перчатки и защитная одежда; экран для защиты окружающих", "Уберите горючие материалы из зоны и проверьте её после окончания работ"] },
    crane: { t: "Кран и сигнальщик", b: ["Подъём только с аттестованным сигнальщиком и постоянной связью с крановщиком", "Проверяйте грузозахватные приспособления перед использованием — не используйте повреждённые", "Запрещено стоять или проходить под висящим грузом"] },
    general: { t: "Разнорабочий / подсобник", b: ["Выполняйте только ту работу, которую дал прораб", "Поднимайте правильно — согните колени, спина прямая, тяжёлый груз вдвоём", "Не включайте оборудование и инструмент, к работе с которым вы не допущены"] },
    other: { t: "Другое", b: [] },
  },
  ro: {
    structure: { t: "Structură și cofraje", b: ["Verificați stabilitatea cofrajelor și popilor înainte și în timpul turnării", "Nu stați sub bena de beton sau sub o sarcină ridicată", "La marginea planșeului lucrați doar cu balustradă sau ham prins"] },
    rebar: { t: "Fierărie-betoane", b: ["Acoperiți capetele de fier ieșite cu capace de protecție", "Mănuși de lucru și ochelari de protecție la tăiere și îndoire", "Nu ridicați singur bare lungi sau grele — lucrați în doi"] },
    electric: { t: "Lucrări electrice", b: ["Lucrați doar pe instalații scoase de sub tensiune — blocare și etichetare înainte de început", "Folosiți scule izolate și verificați lipsa tensiunii înainte de atingere", "Cabluri provizorii ridicate și protejate, tablou cu diferențial funcțional"] },
    plumbing: { t: "Instalații sanitare", b: ["Lucrați în șanțuri și săpături doar dacă sunt sprijinite sau taluzate", "Aerisiți când folosiți adezivi și solvenți — fără flacără deschisă în apropiere", "Închideți robinetele și eliberați presiunea înainte de demontarea țevilor"] },
    plaster: { t: "Tencuială și vopsitorie", b: ["Schelă sau platformă sigură cu balustradă — nu lucrați pe fațade de pe scară", "Mască și aerisire când lucrați cu vopsele, solvenți și chit", "Ochelari de protecție la proiectarea tencuielii și la lucrul deasupra capului"] },
    tiling: { t: "Gresie, faianță și placări", b: ["Mască de praf și ochelari la tăierea plăcilor — de preferat tăiere umedă", "Genunchiere și poziție corectă de lucru; ridicați sacii în doi", "Strângeți resturile și păstrați pardoseala uscată ca să nu alunecați"] },
    drywall: { t: "Rigips", b: ["Platforme și schele mobile cu frâne blocate și balustrade", "Ochelari de protecție și mască la tăiere și șlefuire", "Ridicați plăcile de rigips în doi și depozitați-le stabil, culcate"] },
    glazing: { t: "Tâmplărie aluminiu și sticlă", b: ["Montați ferestrele în golurile de fațadă doar cu hamul prins", "Transportați sticla cu mănuși anti-tăiere, în doi sau cu ventuze", "Îngrădiți zona de sub lucrările de fațadă"] },
    waterproof: { t: "Hidroizolații", b: ["Pe acoperiș — balustradă perimetrală sau ham prins", "Arzător cu gaz: stingător la îndemână, verificați furtunurile și închideți butelia la final", "Mănuși și aerisire când lucrați cu materiale de izolație și solvenți"] },
    welding: { t: "Sudură și confecții metalice", b: ["Permis de lucru cu foc și stingător lângă locul de muncă", "Mască de sudură, mănuși și îmbrăcăminte de protecție; paravan pentru protecția celorlalți", "Îndepărtați materialele inflamabile din zonă și verificați-o după terminarea lucrului"] },
    crane: { t: "Macara și semnalizare", b: ["Ridicați doar cu semnalizator autorizat și legătură permanentă cu macaragiul", "Verificați accesoriile de ridicare înainte de folosire — nu folosiți accesorii deteriorate", "Este interzis să stați sau să treceți sub o sarcină suspendată"] },
    general: { t: "Muncă generală / ajutor", b: ["Faceți doar sarcina primită de la șeful de lucrări", "Ridicați corect — genunchii îndoiți, spatele drept, sarcinile grele în doi", "Nu porniți echipamente sau scule pentru care nu sunteți autorizat"] },
    other: { t: "Altele", b: [] },
  },
  hi: {
    structure: { t: "ढाँचा और शटरिंग", b: ["ढलाई से पहले और उसके दौरान शटरिंग और टेकों की स्थिरता जाँचें", "कंक्रीट की बाल्टी या उठाए गए भार के नीचे खड़े न हों", "स्लैब के किनारे पर केवल रेलिंग या बंधे हुए हार्नेस के साथ काम करें"] },
    rebar: { t: "सरिया का काम", b: ["बाहर निकले सरिया के सिरों पर सुरक्षा कैप लगाएँ", "काटते और मोड़ते समय दस्ताने और सुरक्षा चश्मा पहनें", "लंबे या भारी सरिया अकेले न उठाएँ — दो लोग मिलकर उठाएँ"] },
    electric: { t: "बिजली का काम", b: ["केवल बिजली बंद की गई व्यवस्था पर काम करें — शुरू करने से पहले लॉक और टैग लगाएँ", "इन्सुलेटेड औज़ार इस्तेमाल करें और छूने से पहले जाँचें कि करंट नहीं है", "अस्थायी तारें ऊँची और सुरक्षित हों, पैनल में चालू RCD हो"] },
    plumbing: { t: "प्लंबिंग", b: ["खाई और खुदाई में तभी काम करें जब दीवारों को सहारा दिया गया हो या ढलान बनी हो", "गोंद और सॉल्वेंट के साथ काम करते समय हवा आने-जाने दें — पास में खुली आग नहीं", "पाइप खोलने से पहले वाल्व बंद करें और दबाव निकालें"] },
    plaster: { t: "प्लास्टर और पेंट", b: ["रेलिंग वाला सही मचान या प्लेटफ़ॉर्म इस्तेमाल करें — बाहरी दीवार पर सीढ़ी से काम न करें", "पेंट, सॉल्वेंट और पुट्टी के साथ काम करते समय मास्क और हवा का प्रवाह", "प्लास्टर छिड़कते और सिर के ऊपर काम करते समय सुरक्षा चश्मा"] },
    tiling: { t: "टाइल और क्लैडिंग", b: ["टाइल काटते समय धूल का मास्क और सुरक्षा चश्मा — गीली कटिंग बेहतर है", "घुटनों के पैड और सही मुद्रा; बोरियाँ दो लोग मिलकर उठाएँ", "कटे टुकड़े हटाएँ और फिसलने से बचने के लिए फ़र्श सूखा रखें"] },
    drywall: { t: "जिप्सम / ड्राईवॉल", b: ["चलने वाले प्लेटफ़ॉर्म और मचान के ब्रेक लॉक हों और रेलिंग लगी हो", "काटते और घिसते समय सुरक्षा चश्मा और मास्क", "जिप्सम बोर्ड दो लोग मिलकर उठाएँ और उन्हें स्थिर व लिटाकर रखें"] },
    glazing: { t: "एल्युमिनियम और काँच", b: ["बाहरी दीवार के खुले हिस्सों में खिड़की केवल बंधे हार्नेस के साथ लगाएँ", "काँच कट-रोधी दस्तानों के साथ, दो लोग मिलकर या वैक्यूम से उठाएँ", "बाहरी दीवार के काम के नीचे वाले क्षेत्र को घेर दें"] },
    waterproof: { t: "वॉटरप्रूफ़िंग", b: ["छत पर — चारों ओर रेलिंग या बंधा हुआ हार्नेस", "गैस टॉर्च: पास में अग्निशामक, पाइप जाँचें और काम के बाद सिलेंडर बंद करें", "वॉटरप्रूफ़िंग सामग्री और सॉल्वेंट के साथ दस्ताने और हवा का प्रवाह"] },
    welding: { t: "वेल्डिंग और फ़ैब्रिकेशन", b: ["गर्म काम का परमिट और कार्यस्थल के पास अग्निशामक", "वेल्डिंग मास्क, दस्ताने और सुरक्षा कपड़े; दूसरों की सुरक्षा के लिए परदा", "क्षेत्र से ज्वलनशील सामग्री हटाएँ और काम ख़त्म होने के बाद जाँच करें"] },
    crane: { t: "क्रेन और सिग्नलमैन", b: ["केवल प्रमाणित सिग्नलमैन के साथ और क्रेन ऑपरेटर से लगातार संपर्क रखते हुए भार उठाएँ", "इस्तेमाल से पहले उठाने के उपकरण जाँचें — ख़राब उपकरण इस्तेमाल न करें", "लटके हुए भार के नीचे खड़ा होना या गुज़रना मना है"] },
    general: { t: "सामान्य काम / हेल्पर", b: ["केवल वही काम करें जो फोरमैन ने दिया है", "सही तरीके से उठाएँ — घुटने मोड़ें, पीठ सीधी रखें, भारी भार दो लोग मिलकर", "जिस उपकरण या औज़ार को चलाने की अनुमति नहीं है, उसे न चलाएँ"] },
    other: { t: "अन्य", b: [] },
  },
  si: {
    structure: { t: "ව්‍යුහය සහ ෆෝම්වර්ක්", b: ["කොන්ක්‍රීට් දැමීමට පෙර සහ අතරතුර ෆෝම්වර්ක් සහ ආධාරකවල ස්ථාවරත්වය පරීක්ෂා කරන්න", "කොන්ක්‍රීට් බාල්දියක් හෝ ඔසවන ලද බරක් යටින් නොසිටින්න", "ස්ලැබයේ දාරයේ වැඩ කරන්නේ වැටක් හෝ සම්බන්ධ කළ හාර්නස් එකක් සමඟ පමණි"] },
    rebar: { t: "යකඩ වැඩ", b: ["පිටතට නෙරා ඇති යකඩ කෙළවර ආරක්ෂිත තොප්පිවලින් වසන්න", "කපන විට සහ නවන විට අත්වැසුම් සහ ආරක්ෂිත කණ්ණාඩි පළඳින්න", "දිග හෝ බර යකඩ කූරු තනිව ඔසවන්න එපා — දෙදෙනෙකු සමඟ වැඩ කරන්න"] },
    electric: { t: "විදුලි වැඩ", b: ["විදුලිය විසන්ධි කළ පද්ධති මත පමණක් වැඩ කරන්න — ආරම්භයට පෙර අගුලු දමා ලේබල් කරන්න", "පරිවරණය කළ උපකරණ භාවිත කර, ස්පර්ශ කිරීමට පෙර විදුලිය නැති බව පරීක්ෂා කරන්න", "තාවකාලික කේබල් උසින් හා ආරක්ෂිතව, ක්‍රියාකාරී RCD සහිත පුවරුවක්"] },
    plumbing: { t: "ජලනල වැඩ", b: ["කාණු සහ කැණීම්වල වැඩ කරන්නේ බිත්තිවලට ආධාරක ඇත්නම් හෝ බෑවුම් කර ඇත්නම් පමණි", "මැලියම් සහ ද්‍රාවක සමඟ වැඩ කරන විට වාතාශ්‍රය — අසල විවෘත ගින්නක් නැත", "නල ගලවීමට පෙර කපාට වසා පීඩනය මුදා හරින්න"] },
    plaster: { t: "බදාම සහ තීන්ත", b: ["වැට සහිත නිසි පලංචියක් හෝ වේදිකාවක් — මුහුණත් මත ඉණිමඟෙන් වැඩ නොකරන්න", "තීන්ත, ද්‍රාවක සහ පුට්ටි සමඟ වැඩ කරන විට මුඛ ආවරණය සහ වාතාශ්‍රය", "බදාම ඉසින විට සහ හිසට ඉහළින් වැඩ කරන විට ආරක්ෂිත කණ්ණාඩි"] },
    tiling: { t: "ටයිල් සහ ආවරණ", b: ["ටයිල් කපන විට දූවිලි ආවරණය සහ ආරක්ෂිත කණ්ණාඩි — තෙත් කැපීම වඩා හොඳයි", "දණහිස් ආරක්ෂක සහ නිවැරදි ඉරියව්ව; මලු දෙදෙනෙකු සමඟ ඔසවන්න", "කැබලි ඉවත් කර ලිස්සා යාම වැළැක්වීමට බිම වියළිව තබා ගන්න"] },
    drywall: { t: "ජිප්සම් බෝඩ්", b: ["ජංගම වේදිකා සහ පලංචිවල තිරිංග අගුලු දමා වැට සවි කර තිබිය යුතුයි", "කපන සහ ඔප දමන විට ආරක්ෂිත කණ්ණාඩි සහ මුඛ ආවරණය", "ජිප්සම් පුවරු දෙදෙනෙකු සමඟ ඔසවා, ස්ථාවරව බිම තබා ගබඩා කරන්න"] },
    glazing: { t: "ඇලුමිනියම් සහ වීදුරු", b: ["මුහුණතේ විවරවල ජනෙල් සවි කරන්නේ සම්බන්ධ කළ හාර්නස් එකක් සමඟ පමණි", "කැපීම් වළක්වන අත්වැසුම් සමඟ, දෙදෙනෙකු හෝ රික්ත උපකරණයකින් වීදුරු රැගෙන යන්න", "මුහුණත් වැඩට පහළින් ඇති ප්‍රදේශය වට කරන්න"] },
    waterproof: { t: "ජල ආරක්ෂණ", b: ["වහලය මත — වටා වැටක් හෝ සම්බන්ධ කළ හාර්නස් එකක්", "ගෑස් පන්දම: ගිනි නිවනය ළඟින්, නල පරීක්ෂා කර අවසානයේ සිලින්ඩරය වසන්න", "ජල ආරක්ෂණ ද්‍රව්‍ය සහ ද්‍රාවක සමඟ අත්වැසුම් සහ වාතාශ්‍රය"] },
    welding: { t: "වෑල්ඩින් සහ ලෝහ වැඩ", b: ["උණුසුම් වැඩ අවසරය සහ වැඩ කරන ස්ථානය අසල ගිනි නිවනයක්", "වෑල්ඩින් මුහුණු ආවරණය, අත්වැසුම් සහ ආරක්ෂිත ඇඳුම්; අන් අය ආරක්ෂා කිරීමට තිරයක්", "ප්‍රදේශයෙන් දැවෙන ද්‍රව්‍ය ඉවත් කර වැඩ අවසානයේ පරීක්ෂා කරන්න"] },
    crane: { t: "දොඹකරය සහ සංඥා කරු", b: ["බර ඔසවන්නේ සහතික ලත් සංඥා කරුවෙකු සමඟ සහ දොඹකර ක්‍රියාකරු සමඟ නිරන්තර සම්බන්ධතාවයෙන් පමණි", "භාවිතයට පෙර එසවීමේ උපකරණ පරීක්ෂා කරන්න — හානි වූ උපකරණ භාවිත නොකරන්න", "එල්ලෙන බරක් යටින් සිටීම හෝ ගමන් කිරීම තහනම්"] },
    general: { t: "සාමාන්‍ය වැඩ / සහායක", b: ["වැඩ කළමනාකරු ඔබට දුන් කාර්යය පමණක් කරන්න", "නිවැරදිව ඔසවන්න — දණහිස් නවා, පිට කෙළින් තබා, බර දේ දෙදෙනෙකු සමඟ", "ඔබට අවසර නැති උපකරණ හෝ යන්ත්‍ර ක්‍රියාත්මක නොකරන්න"] },
    other: { t: "වෙනත්", b: [] },
  },
  zh: {
    structure: { t: "主体结构和模板", b: ["浇筑前和浇筑过程中检查模板和支撑的稳定性", "不要站在混凝土料斗或吊起的重物下方", "在楼板边缘作业时，必须有护栏或系好安全带"] },
    rebar: { t: "钢筋工", b: ["用保护帽盖住突出的钢筋头", "切割和弯曲钢筋时戴手套和护目镜", "不要独自搬运长或重的钢筋——两人一起搬"] },
    electric: { t: "电工", b: ["只能在已断电的设备上作业——开工前上锁挂牌", "使用绝缘工具，接触前确认无电压", "临时电缆要架高并加以保护，配电箱要有正常工作的漏电保护器"] },
    plumbing: { t: "水暖工", b: ["只有在沟槽和基坑有支护或放坡时才能进入作业", "使用胶水和溶剂时保持通风——附近不得有明火", "拆卸管道前先关闭阀门并泄压"] },
    plaster: { t: "抹灰和油漆", b: ["使用带护栏的合格脚手架或平台——不要站在梯子上进行外墙作业", "使用油漆、溶剂和腻子时戴口罩并保持通风", "喷涂抹灰和头顶作业时戴护目镜"] },
    tiling: { t: "贴砖和饰面", b: ["切割瓷砖时戴防尘口罩和护目镜——最好湿切", "戴护膝并保持正确姿势；袋装材料两人一起搬", "清理碎料，保持地面干燥，防止滑倒"] },
    drywall: { t: "石膏板", b: ["移动平台和脚手架要锁住刹车并装好护栏", "切割和打磨时戴护目镜和口罩", "石膏板两人一起搬，平放稳固存放"] },
    glazing: { t: "铝合金门窗和玻璃", b: ["在外墙洞口安装窗户时必须系好安全带", "搬运玻璃戴防割手套，两人一起或使用真空吸盘", "将外墙作业下方区域围起来"] },
    waterproof: { t: "防水", b: ["在屋面作业——必须有周边护栏或系好安全带", "燃气喷枪：灭火器放在手边，检查软管，完工后关闭气瓶", "使用防水材料和溶剂时戴手套并保持通风"] },
    welding: { t: "电焊和钢结构", b: ["办理动火作业许可，作业点旁配备灭火器", "戴焊接面罩、手套和防护服；设置挡板保护他人", "清除作业区域的易燃物，完工后进行检查"] },
    crane: { t: "塔吊和信号工", b: ["只有在持证信号工指挥并与塔吊司机保持联系时才能吊装", "使用前检查吊具——不要使用损坏的吊具", "严禁站在或经过悬吊重物下方"] },
    general: { t: "普工 / 辅助工", b: ["只做工长分配给你的工作", "正确搬运——弯曲膝盖，背部挺直，重物两人一起搬", "不要操作你没有资质的设备或工具"] },
    other: { t: "其他", b: [] },
  },
};
const TRADE_UI_KEYS = ['chooseTrade','trade','changeTrade','tradeTopic','phone','errPhone'];
const TRADE_UI = {"he": {"chooseTrade": "בחרו את המקצוע שלכם", "trade": "מקצוע", "changeTrade": "שינוי מקצוע", "tradeTopic": "תדריך למקצוע שלך", "phone": "מספר טלפון (לא חובה)", "errPhone": "מספר טלפון לא תקין"}, "en": {"chooseTrade": "Choose your trade", "trade": "Trade", "changeTrade": "Change trade", "tradeTopic": "Briefing for your trade", "phone": "Phone number (optional)", "errPhone": "Invalid phone number"}, "ar": {"chooseTrade": "اختر مهنتك", "trade": "المهنة", "changeTrade": "تغيير المهنة", "tradeTopic": "إرشاد خاص بمهنتك", "phone": "رقم الهاتف (اختياري)", "errPhone": "رقم الهاتف غير صحيح"}, "ru": {"chooseTrade": "Выберите вашу профессию", "trade": "Профессия", "changeTrade": "Сменить профессию", "tradeTopic": "Инструктаж по вашей профессии", "phone": "Номер телефона (необязательно)", "errPhone": "Неверный номер телефона"}, "ro": {"chooseTrade": "Alegeți meseria dvs.", "trade": "Meserie", "changeTrade": "Schimbați meseria", "tradeTopic": "Instructaj pentru meseria dvs.", "phone": "Număr de telefon (opțional)", "errPhone": "Număr de telefon invalid"}, "hi": {"chooseTrade": "अपना पेशा चुनें", "trade": "पेशा", "changeTrade": "पेशा बदलें", "tradeTopic": "आपके पेशे के लिए ब्रीफ़िंग", "phone": "फ़ोन नंबर (वैकल्पिक)", "errPhone": "फ़ोन नंबर ग़लत है"}, "si": {"chooseTrade": "ඔබේ වෘත්තිය තෝරන්න", "trade": "වෘත්තිය", "changeTrade": "වෘත්තිය වෙනස් කරන්න", "tradeTopic": "ඔබේ වෘත්තියට උපදෙස්", "phone": "දුරකථන අංකය (අත්‍යවශ්‍ය නොවේ)", "errPhone": "දුරකථන අංකය වැරදියි"}, "zh": {"chooseTrade": "选择你的工种", "trade": "工种", "changeTrade": "更改工种", "tradeTopic": "你所在工种的安全交底", "phone": "电话号码（选填）", "errPhone": "电话号码无效"}};


/* ---------- זכויות יוצרים ---------- */
const COPYRIGHT = {
  year: '2026',
  owner: 'עידן עמוס',
  ownerEn: 'Idan Amos',
  short: '© 2026 עידן עמוס · כל הזכויות שמורות',
  full: 'האפליקציה "תדריך בטיחות באתר", לרבות הקוד, העיצוב, מבנה המערכת, התכנים והתרגומים, היא קניינו של עידן עמוס וכל הזכויות בה שמורות לו. השימוש מותר לצורך עבודה שוטפת במסגרת שאושרה. אין להעתיק, לשכפל, להפיץ, לשנות, למכור, להשכיר או לעשות כל שימוש מסחרי באפליקציה או בחלק ממנה — אלא בתיאום ובאישור מראש ובכתב מעידן עמוס.',
  en: '© 2026 Idan Amos. All rights reserved. Commercial use only with prior written permission.',
};
function copyrightFooterHTML(lang = 'he') {
  return lang === 'he'
    ? `<div>${esc(COPYRIGHT.short)}</div><div>שימוש מסחרי — רק בתיאום ובאישור מראש ובכתב מעידן עמוס</div>`
    : `<div dir="ltr">${esc(COPYRIGHT.en)}</div><div>${esc(COPYRIGHT.short)}</div>`;
}

/* ---------- מזג אוויר: הנחיות יומיות לפי תנאי מזג האוויר, ב-8 שפות ---------- */
const WEATHER_KEYS = ['rain', 'wind', 'heat', 'haze'];
const WEATHER_ICONS = { rain: '🌧️', wind: '💨', heat: '🌡️', haze: '🌫️', extra: '🌦️' };
const WEATHER = {
  he: {
    rain: { t: 'גשם וסערה', b: ['אין עבודה על גגות, תקרות פתוחות ופיגומים חיצוניים בזמן גשם או ברקים', 'לכסות ולהגן על לוחות חשמל, כבלים וכלים חשמליים — אין לעבוד עם חשמל בידיים רטובות או בתוך שלוליות', 'משטחים רטובים מחליקים: נעליים תקינות, לנקות בוץ ולהיזהר במדרגות ובסולמות', 'לבדוק חפירות, דיפון ומשאבות ניקוז — אין להיכנס לבור מוצף', 'בזמן ברקים — להפסיק עבודת עגורן ולהתרחק ממבנים ומוטות מתכת גבוהים'] },
    wind: { t: 'רוחות חזקות', b: ['עבודת העגורן וההרמות נעצרות לפי הוראת מנהל העבודה ומגבלת הרוח של העגורן', 'לקשור או לפנות חומרים קלים, לוחות, יריעות ופסולת מקומות גבוהים', 'אין לעבוד על פיגומים חיצוניים, בשולי תקרות ובחזיתות ברוח חזקה', 'לבדוק יציבות פיגומים, רשתות, גדרות ושלטים', 'משקפי מגן נגד אבק וחלקים מעופפים'] },
    heat: { t: 'חמסין ועומס חום', b: ['לשתות מים כל 15–20 דקות גם בלי תחושת צמא — מים קרים זמינים בכל קומה', 'הפסקות בצל; עבודה קשה כמה שיותר מוקדם בבוקר', 'כיסוי ראש עם מגן עורף, ביגוד בהיר עם שרוולים', 'סימני מכת חום: סחרחורת, בחילה, כאב ראש, בלבול — להפסיק מיד, להעביר לצל ולדווח', 'לשמור אחד על השני — לא להשאיר אף עובד לבד בחום'] },
    haze: { t: 'אובך ואבק', b: ['מסכת אבק (FFP2) ומשקפי מגן בעבודה בחוץ', 'להפחית מאמץ גופני בחוץ ולקחת הפסקות במקום סגור', 'ראות מוגבלת: זהירות מתנועת כלים ומשאיות, אפוד זוהר חובה', 'עובד עם אסתמה או קושי בנשימה — לדווח למנהל העבודה', 'להרטיב משטחים ולכסות ערימות חול ופסולת'] },
  },
  en: {
    rain: { t: 'Rain and storm', b: ['No work on roofs, open slabs or external scaffolding during rain or lightning', 'Cover and protect electrical panels, cables and power tools — never work with electricity with wet hands or in puddles', 'Wet surfaces are slippery: proper shoes, clean off mud, take care on stairs and ladders', 'Check excavations, shoring and drainage pumps — do not enter a flooded pit', 'During lightning — stop crane work and keep away from tall metal structures and rods'] },
    wind: { t: 'Strong winds', b: ['Crane work and lifting stop as instructed by the foreman and the crane wind limit', 'Tie down or remove light materials, boards, sheets and debris from high places', 'No work on external scaffolding, slab edges or facades in strong wind', 'Check stability of scaffolds, nets, fences and signs', 'Safety glasses against dust and flying objects'] },
    heat: { t: 'Heatwave (Hamsin)', b: ['Drink water every 15–20 minutes even if not thirsty — cold water on every floor', 'Breaks in the shade; do heavy work as early in the morning as possible', 'Head cover with neck protection, light-colored clothes with sleeves', 'Heatstroke signs: dizziness, nausea, headache, confusion — stop at once, move to shade and report', 'Watch out for each other — never leave a worker alone in the heat'] },
    haze: { t: 'Haze and dust', b: ['Dust mask (FFP2) and safety glasses when working outdoors', 'Reduce physical effort outdoors and take breaks indoors', 'Low visibility: watch out for machines and trucks, high-visibility vest is mandatory', 'Workers with asthma or breathing problems — tell the foreman', 'Wet down surfaces and cover piles of sand and debris'] },
  },
  ar: {
    rain: { t: 'مطر وعاصفة', b: ['ممنوع العمل على الأسطح والأسقف المفتوحة والسقالات الخارجية أثناء المطر أو البرق', 'تغطية وحماية لوحات الكهرباء والكوابل والأدوات الكهربائية — ممنوع العمل بالكهرباء بأيدٍ مبللة أو داخل برك الماء', 'الأسطح المبللة زلقة: حذاء مناسب، تنظيف الطين والحذر على الدرج والسلالم', 'فحص الحفريات والتدعيم ومضخات التصريف — ممنوع الدخول إلى حفرة مغمورة بالماء', 'أثناء البرق — إيقاف عمل الرافعة والابتعاد عن المباني والقضبان المعدنية العالية'] },
    wind: { t: 'رياح قوية', b: ['يتوقف عمل الرافعة والرفع حسب تعليمات مسؤول العمل وحد الرياح للرافعة', 'ربط أو إزالة المواد الخفيفة والألواح والأغطية والنفايات من الأماكن المرتفعة', 'ممنوع العمل على السقالات الخارجية وحواف الأسقف والواجهات في الرياح القوية', 'فحص ثبات السقالات والشبكات والأسوار واللافتات', 'نظارات واقية من الغبار والأجسام المتطايرة'] },
    heat: { t: 'خماسين وحر شديد', b: ['شرب الماء كل 15–20 دقيقة حتى بدون عطش — ماء بارد متوفر في كل طابق', 'استراحات في الظل؛ العمل الشاق في ساعات الصباح الباكر قدر الإمكان', 'غطاء رأس مع حماية للرقبة، ملابس فاتحة بأكمام', 'علامات ضربة الشمس: دوخة، غثيان، صداع، ارتباك — التوقف فورًا والنقل إلى الظل والإبلاغ', 'انتبهوا لبعضكم — لا تتركوا أي عامل وحده في الحر'] },
    haze: { t: 'غبار وضباب', b: ['كمامة غبار (FFP2) ونظارات واقية عند العمل في الخارج', 'تقليل الجهد البدني في الخارج وأخذ استراحات في مكان مغلق', 'رؤية محدودة: الحذر من حركة الآليات والشاحنات، السترة العاكسة إلزامية', 'العامل المصاب بالربو أو صعوبة في التنفس — يبلّغ مسؤول العمل', 'ترطيب الأسطح وتغطية أكوام الرمل والنفايات'] },
  },
  ru: {
    rain: { t: 'Дождь и гроза', b: ['Не работать на крышах, открытых перекрытиях и наружных лесах во время дождя или грозы', 'Укрыть и защитить электрощиты, кабели и электроинструмент — не работать с электричеством мокрыми руками или в лужах', 'Мокрые поверхности скользкие: исправная обувь, очищать грязь, осторожно на лестницах и стремянках', 'Проверить котлованы, крепления и дренажные насосы — не входить в затопленную яму', 'Во время грозы — остановить работу крана и держаться подальше от высоких металлических конструкций'] },
    wind: { t: 'Сильный ветер', b: ['Работа крана и подъёмы прекращаются по указанию прораба и ограничению крана по ветру', 'Закрепить или убрать лёгкие материалы, листы, плёнку и мусор с высоты', 'Не работать на наружных лесах, у края перекрытий и на фасадах при сильном ветре', 'Проверить устойчивость лесов, сеток, ограждений и знаков', 'Защитные очки от пыли и летящих предметов'] },
    heat: { t: 'Хамсин и жара', b: ['Пить воду каждые 15–20 минут, даже без жажды — холодная вода на каждом этаже', 'Перерывы в тени; тяжёлую работу — как можно раньше утром', 'Головной убор с защитой шеи, светлая одежда с рукавами', 'Признаки теплового удара: головокружение, тошнота, головная боль, спутанность — сразу остановиться, перейти в тень и сообщить', 'Следите друг за другом — не оставляйте рабочего одного в жару'] },
    haze: { t: 'Пыльная мгла', b: ['Пылевая маска (FFP2) и защитные очки при работе на улице', 'Снизить физическую нагрузку на улице, перерывы в закрытом помещении', 'Плохая видимость: осторожно с техникой и грузовиками, светоотражающий жилет обязателен', 'Рабочие с астмой или проблемами дыхания — сообщить прорабу', 'Смачивать поверхности и укрывать кучи песка и мусора'] },
  },
  ro: {
    rain: { t: 'Ploaie și furtună', b: ['Nu se lucrează pe acoperișuri, plăci deschise sau schele exterioare în timpul ploii sau al fulgerelor', 'Acoperiți și protejați tablourile electrice, cablurile și sculele electrice — nu lucrați cu electricitate cu mâinile ude sau în bălți', 'Suprafețele ude alunecă: încălțăminte bună, curățați noroiul, atenție pe scări', 'Verificați săpăturile, sprijinirile și pompele de drenaj — nu intrați într-o groapă inundată', 'Când fulgeră — opriți lucrul cu macaraua și stați departe de structuri metalice înalte'] },
    wind: { t: 'Vânt puternic', b: ['Lucrul cu macaraua și ridicările se opresc la instrucțiunea maistrului și conform limitei de vânt a macaralei', 'Legați sau îndepărtați materialele ușoare, plăcile, foliile și deșeurile de la înălțime', 'Nu se lucrează pe schele exterioare, la marginea plăcilor sau pe fațade pe vânt puternic', 'Verificați stabilitatea schelelor, plaselor, gardurilor și panourilor', 'Ochelari de protecție împotriva prafului și obiectelor zburătoare'] },
    heat: { t: 'Caniculă (Hamsin)', b: ['Beți apă la fiecare 15–20 de minute chiar dacă nu vă e sete — apă rece la fiecare etaj', 'Pauze la umbră; munca grea cât mai devreme dimineața', 'Acoperământ pentru cap cu protecție pentru ceafă, haine deschise la culoare cu mâneci', 'Semne de insolație: amețeală, greață, durere de cap, confuzie — opriți imediat, mutați la umbră și raportați', 'Aveți grijă unii de alții — nu lăsați niciun muncitor singur în căldură'] },
    haze: { t: 'Ceață de praf', b: ['Mască de praf (FFP2) și ochelari de protecție la lucrul în exterior', 'Reduceți efortul fizic afară și faceți pauze într-un spațiu închis', 'Vizibilitate redusă: atenție la utilaje și camioane, vesta reflectorizantă este obligatorie', 'Muncitorii cu astm sau probleme de respirație — anunțați maistrul', 'Udați suprafețele și acoperiți grămezile de nisip și deșeuri'] },
  },
  hi: {
    rain: { t: 'बारिश और तूफ़ान', b: ['बारिश या बिजली कड़कने के समय छत, खुले स्लैब और बाहरी मचान पर काम नहीं करें', 'बिजली के पैनल, केबल और बिजली के औज़ार ढककर सुरक्षित रखें — गीले हाथों से या पानी में बिजली का काम नहीं करें', 'गीली सतह फिसलन भरी होती है: सही जूते पहनें, कीचड़ साफ़ करें, सीढ़ियों पर सावधान रहें', 'खुदाई, सपोर्ट और पानी निकालने के पंप जाँचें — पानी भरे गड्ढे में न उतरें', 'बिजली कड़कने पर — क्रेन का काम रोकें और ऊँचे धातु के ढाँचों से दूर रहें'] },
    wind: { t: 'तेज़ हवा', b: ['फोरमैन के निर्देश और क्रेन की हवा-सीमा के अनुसार क्रेन और लिफ़्टिंग का काम रोकें', 'हल्का सामान, बोर्ड, चादरें और कचरा ऊँची जगहों से बाँधें या हटाएँ', 'तेज़ हवा में बाहरी मचान, स्लैब के किनारे और दीवार के बाहरी हिस्से पर काम नहीं करें', 'मचान, जाल, बाड़ और बोर्ड की मज़बूती जाँचें', 'धूल और उड़ती चीज़ों से बचने के लिए सुरक्षा चश्मा पहनें'] },
    heat: { t: 'लू और भीषण गर्मी (हमसीन)', b: ['प्यास न लगे तब भी हर 15–20 मिनट में पानी पिएँ — हर मंज़िल पर ठंडा पानी उपलब्ध', 'छाँव में आराम करें; भारी काम जितना हो सके सुबह जल्दी करें', 'गर्दन ढकने वाली टोपी, हल्के रंग के पूरी बाँह के कपड़े पहनें', 'लू लगने के लक्षण: चक्कर, जी मिचलाना, सिरदर्द, भ्रम — तुरंत काम रोकें, छाँव में ले जाएँ और सूचना दें', 'एक-दूसरे का ध्यान रखें — गर्मी में किसी को अकेले काम न करने दें'] },
    haze: { t: 'धूल भरी धुंध', b: ['बाहर काम करते समय धूल का मास्क (FFP2) और सुरक्षा चश्मा पहनें', 'बाहर शारीरिक मेहनत कम करें और बंद जगह में आराम करें', 'कम दृश्यता: मशीनों और ट्रकों से सावधान रहें, चमकीली जैकेट अनिवार्य है', 'दमा या साँस की तकलीफ़ वाले मज़दूर — फोरमैन को बताएँ', 'सतहों पर पानी छिड़कें और रेत व कचरे के ढेर ढकें'] },
  },
  si: {
    rain: { t: 'වැස්ස සහ කුණාටුව', b: ['වැස්ස හෝ අකුණු ඇති විට වහල, විවෘත තට්ටු සහ පිටත පලංචි මත වැඩ නොකරන්න', 'විදුලි පුවරු, කේබල් සහ විදුලි මෙවලම් ආවරණය කර ආරක්ෂා කරන්න — තෙත් අතින් හෝ වතුර තුළ විදුලි වැඩ නොකරන්න', 'තෙත් මතුපිට ලිස්සනසුලුයි: සුදුසු සපත්තු, මඩ පිරිසිදු කරන්න, පඩිපෙළ සහ ඉණිමං මත ප්‍රවේශම් වන්න', 'කැණීම්, ආධාරක සහ ජල පොම්ප පරීක්ෂා කරන්න — ජලයෙන් පිරුණු වළකට ඇතුළු නොවන්න', 'අකුණු ඇති විට — දොඹකර වැඩ නවත්වා උස ලෝහ ව්‍යුහවලින් ඈත් වන්න'] },
    wind: { t: 'තද සුළඟ', b: ['ෆෝමන්ගේ උපදෙස් සහ දොඹකරයේ සුළං සීමාව අනුව දොඹකර සහ එසවීමේ වැඩ නවත්වන්න', 'සැහැල්ලු ද්‍රව්‍ය, පුවරු, රෙදි සහ කසළ උස් ස්ථානවලින් බැඳ තබන්න හෝ ඉවත් කරන්න', 'තද සුළඟේදී පිටත පලංචි, තට්ටු දාර සහ ඉදිරිපස බිත්ති මත වැඩ නොකරන්න', 'පලංචි, දැල්, වැටවල් සහ පුවරුවල ස්ථාවරත්වය පරීක්ෂා කරන්න', 'දූවිලි සහ පියාසර කරන වස්තූන්ගෙන් ආරක්ෂා වීමට ආරක්ෂිත කණ්ණාඩි'] },
    heat: { t: 'දැඩි උෂ්ණත්වය (හම්සින්)', b: ['පිපාසය නැති වුවද සෑම විනාඩි 15–20කට වරක් වතුර බොන්න — සෑම තට්ටුවකම සීතල වතුර', 'සෙවණේ විවේක ගන්න; බර වැඩ හැකි තරම් උදේ පාන්දරින් කරන්න', 'බෙල්ල ආවරණය වන තොප්පියක්, අත් සහිත ලා පැහැති ඇඳුම්', 'තාප ආඝාතයේ ලක්ෂණ: ක්ලාන්තය, ඔක්කාරය, හිසරදය, ව්‍යාකූලත්වය — වහාම නවත්වා සෙවණට ගෙන ගොස් දන්වන්න', 'එකිනෙකා ගැන සැලකිලිමත් වන්න — කිසිවෙකු උණුසුමේ තනිව වැඩට නොතබන්න'] },
    haze: { t: 'දූවිලි මීදුම', b: ['එළිමහනේ වැඩ කරන විට දූවිලි මුහුණු ආවරණය (FFP2) සහ ආරක්ෂිත කණ්ණාඩි', 'එළිමහනේ ශාරීරික වෙහෙස අඩු කර වසා ඇති ස්ථානයක විවේක ගන්න', 'දෘශ්‍යතාව අඩුයි: යන්ත්‍ර සහ ට්‍රක් ගැන ප්‍රවේශම් වන්න, දීප්තිමත් ජැකට්ටුව අනිවාර්යයි', 'ඇදුම හෝ හුස්ම ගැනීමේ අපහසුතා ඇති අය — ෆෝමන්ට දන්වන්න', 'මතුපිට තෙත් කර වැලි සහ කසළ ගොඩවල් ආවරණය කරන්න'] },
  },
  zh: {
    rain: { t: '降雨和暴风雨', b: ['下雨或打雷时禁止在屋顶、敞开楼板和外部脚手架上作业', '遮盖并保护配电箱、电缆和电动工具——禁止湿手或在积水中进行电气作业', '湿滑地面容易滑倒：穿好防滑鞋，清理泥土，上下楼梯和梯子时注意', '检查基坑、支护和排水泵——禁止进入积水的坑内', '打雷时——停止塔吊作业，远离高大的金属结构'] },
    wind: { t: '大风', b: ['按工长指示和塔吊风速限制停止塔吊和吊装作业', '固定或清走高处的轻质材料、板材、篷布和垃圾', '大风时禁止在外部脚手架、楼板边缘和外立面作业', '检查脚手架、安全网、围挡和标牌的稳定性', '佩戴护目镜，防止灰尘和飞溅物'] },
    heat: { t: '热浪（哈姆辛风）', b: ['即使不渴也要每15–20分钟喝一次水——每层都有冷水', '在阴凉处休息；重体力活尽量安排在清晨', '戴有护颈的帽子，穿浅色长袖衣服', '中暑症状：头晕、恶心、头痛、意识模糊——立即停止，转移到阴凉处并报告', '互相照看——不要让任何工人在高温下单独作业'] },
    haze: { t: '沙尘和雾霾', b: ['户外作业时佩戴防尘口罩（FFP2）和护目镜', '减少户外体力消耗，在室内休息', '能见度低：注意机械和卡车，必须穿反光背心', '有哮喘或呼吸困难的工人——告知工长', '洒水湿润地面，遮盖沙堆和垃圾堆'] },
  },
};
// כותרת לבלוק ההנחיות הנוספות שמנהל העבודה כותב, וכותרת "מזג האוויר היום" במסך הפועל
const WEATHER_EXTRA_T = { he: 'הנחיות נוספות למזג האוויר היום', en: 'Additional weather instructions for today', ar: 'تعليمات إضافية حول الطقس اليوم', ru: 'Дополнительные указания по погоде на сегодня', ro: 'Instrucțiuni suplimentare pentru vremea de azi', hi: 'आज के मौसम के लिए अतिरिक्त निर्देश', si: 'අද කාලගුණය සඳහා අමතර උපදෙස්', zh: '今日天气补充说明' };
const WEATHER_LABEL = { he: 'מזג האוויר היום', en: "Today's weather", ar: 'الطقس اليوم', ru: 'Погода сегодня', ro: 'Vremea de azi', hi: 'आज का मौसम', si: 'අද කාලගුණය', zh: '今日天气' };
function weatherTopic(k) {
  const o = { weather: k, icon: WEATHER_ICONS[k], trades: [] };
  LANGS.forEach(l => { o[l.code] = (WEATHER[l.code] || WEATHER.he)[k]; });
  return o;
}
