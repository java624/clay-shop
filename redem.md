Так, **цей проєкт (`clay-shop` / Klei Works) однозначно варто брати** як базу для фінального проєкту. Візуально це вже сильний, естетичний сайт гончарної студії на сучасному стеку (`React 19`, `Vite 8`, `TypeScript`, `Tailwind CSS v4`, `Framer Motion`, `React Router v7`). Вам не доведеться витрачати час на дизайн із нуля — натомість ви зможете сфокусуватися саме на вимогах викладача.

Водночас **у поточному стані проєкт не пройде захист**, бо це прототип із низкою критичних прогалин. Нижче — технічний аудит поточного стану та детальний план робіт на **3 особи**.

---

## 1. Аудит поточного проєкту (що є і що треба доробити)

### Загальна вимога: мінімум 5 сторінок
Зараз у [main.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/main.tsx) налаштовано лише **3 маршрути**:
- `/` ([App.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/App.tsx))
- `/collections` ([CollectionsPage.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/pages/CollectionsPage.tsx))
- `/artists` ([ArtistsPage.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/pages/ArtistsPage.tsx))

**Що зробити:** розширити до **6–7 повноцінних сторінок** (і пожвавити мертві `#`-посилання у [Footer.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Footer.tsx)):
1. `/` — Головна (лендінг-презентація студії)
2. `/collections` — Каталог колекцій з фільтрацією
3. `/collections/:id` (або `/product/:slug`) — **Нова сторінка** деталей виробу (фото, опис, матеріали, розміри, ціна, кнопка замовлення/запиту, JSON-LD `Product`)
4. `/artists` — Майстри та дизайнери
5. `/philosophy` (або `/about`) — **Нова сторінка** про філософію, процес випалу, матеріали та FAQ (добре підійде для `FAQPage` мікророзмітки)
6. `/contact` — **Нова сторінка** контактів, індивідуальних замовлень (Commissions) та мапи/графіка роботи студії
7. `*` (`404`) + `/privacy` (опціонально, щоб у футері не було жодного битого посилання `#`)

### Критичні проблеми SEO та продуктивності (Production-Ready)
1. **SPA-проблема для краулерів:** Vite збирає клієнтський SPA (у [index.html](file:///c:/Users/mrbl9/Downloads/clay-shop/index.html) лише `<div id="root"></div>` і `<title>clay-shop</title>`). Для ідеального SEO потрібно:
   - Динамічні `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) і Twitter Cards для **кожної** сторінки (у React 19 метатеги можна рендерити прямо в компонентах або через `react-helmet-async`).
   - **Pre-rendering (SSG)** після збірки (наприклад, через `vite-plugin-ssg` / `prerender` скрипт на базі Playwright або Puppeteer), щоб на задеплоєному сайті кожен маршрут віддавав готовий HTML із контентом і метатегами для ботів, OpenGraph-перевірок і Screaming Frog.
2. **Немає технічного SEO:** у `public/` відсутні `robots.txt` та `sitemap.xml`, немає `manifest.webmanifest`, немає JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `Product`, `Person`, `FAQPage`).
3. **Порушена ієрархія заголовків:**
   - На головній сторінці `/` взагалі **немає жодного `<h1>`** (усі секції починаються з `<h2>`).
   - У [Footer.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Footer.tsx) використовуються `<h4>` без попереднього `<h3>`.
4. **Надзвичайно важкі зображення у `src/assets/`:**
   - `hero-bg.jpg` — **3.97 MB**
   - `pottery-tools.jpg` — **1.12 MB**
   - `girl-vase.png` — **701 KB**
   - `ceramic-plates.jpg` — **487 KB**, `pottery-wheel.png` — **440 KB**, `pottery-kiln.jpg` — **388 KB**
   - Це вбиває LCP та PageSpeed! Потрібно переконвертувати у `.webp` / `.avif`, нарізати під розміри (`srcset`), додати `width`/`height` та `loading="lazy"` (а головне фото у [Hero.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Hero.tsx) винести з CSS `backgroundImage` у `<img fetchPriority="high">`).
5. **Шрифти та неймінг:**
   - У [index.css](file:///c:/Users/mrbl9/Downloads/clay-shop/src/index.css) Google Fonts підключені через блокуючий `@import url(...)`, а в [ArtApproach.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/ArtApproach.tsx) та [ReshapingSoul.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/ReshapingSoul.tsx) використовується `font-['Poppins']`, який узагалі не підключений.
   - Назва бренду розходиться: `Klei Works` у [Footer.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Footer.tsx) і [Collections.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Collections.tsx), `Clay Works` у [Hero.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Hero.tsx) та на підсторінках, `clay-shop` у [index.html](file:///c:/Users/mrbl9/Downloads/clay-shop/index.html). Варто уніфікувати під один бренд (наприклад, **Klei Works**).

### Критичні проблеми A11Y (WCAG 2.1 / 2.2 AA) та адаптивності
1. **Мобільна навігація відсутня:** у [Header.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Header.tsx) меню має клас `hidden md:flex` — на телефонах і планшетах до 768px пункти меню просто зникають, бургер-меню немає. У [Hero.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Hero.tsx) фон зсунуто `translate-x-[-110px]`, а в [BrandMovement.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/BrandMovement.tsx) руки зсунуті на `-22%`/`-28%`, що треба перевіряти на вузьких екранах (320px–375px).
2. **Немає Skip-link і лендмарків на підсторінках:** [CollectionsPage.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/pages/CollectionsPage.tsx) та [ArtistsPage.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/pages/ArtistsPage.tsx) не мають `<header>`, `<main>`, `<footer>` (лише `<motion.nav>` і `<div>`).
3. **Фіксований Hero у [App.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/App.tsx):** `<Hero />` має `fixed top-0`, а в `<main>` стоїть порожня `<section className="h-screen w-full" />` — це ламає логіку фокусу та читання скрінрідером.
4. **Форми без доступності:**
   - У [GetInTouch.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/GetInTouch.tsx) та підписці в [BrandMovement.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/BrandMovement.tsx) немає `<label>` (лише `placeholder`), використано `focus:outline-none` без видимого `focus-visible` контуру, немає валідації та `aria-live="polite"` повідомлення після відправки.
5. **Контрастність та дрібний текст:**
   - Низький контраст у `text-stone-400` на `#faf9f7`, `text-[#f3ede4]/35` і `/55` у [Footer.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Footer.tsx), `placeholder-stone-800/45`, `text-[#7c654b]/80` у [BrandMovement.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/BrandMovement.tsx), багато текстів по `9px–10px`.
6. **ARIA та анімації (`prefers-reduced-motion`):**
   - Картки товарів у [CollectionsPage.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/pages/CollectionsPage.tsx) — це `<motion.div className="group cursor-pointer">` (неклікабельні з клавіатури), кнопки фільтрів не мають `aria-pressed`.
   - Декоративні SVG (хвилі, контури, стрілки, `LogoMark`, `01/02/03` у [ArtistsPage.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/pages/ArtistsPage.tsx)) не приховані через `aria-hidden="true"`.
   - Обертальні CSS-анімації (`CircularText` у [Hero.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Hero.tsx), `Seal` у [ArtApproach.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/ArtApproach.tsx)) та `Framer Motion` не враховують `prefers-reduced-motion` (потрібен `<MotionConfig reducedMotion="user">` + CSS `@media (prefers-reduced-motion: reduce)`).

---

## 2. Детальний план розподілу на 3 особи

Щоб ви не конфліктували в одному й тому самому коді, найкраще поділити роботу за **чіткими зонами відповідальності**:

### Особа 1 — Архітектура, нові сторінки (5+), адаптивність і Production-ready / Deploy
**Зона відповідальності:** структура роутингу, сторінки, мобільна адаптація, спільний Layout, форма зворотного зв’язку, деплой.

**Конкретні задачі:**
1. **Винести спільний дані-шар (`src/data/`):**
   - Створити типізовані файли даних `src/data/products.ts` (розширити опис, розміри, наявність, slug, `alt`-тексти) та `src/data/artists.ts` (щоб дані не дублювалися між [Artists.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Artists.tsx) та [ArtistsPage.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/pages/ArtistsPage.tsx)).
2. **Створити спільний `Layout` та єдиний `Header` + `Footer` для всіх сторінок:**
   - Винести навігацію на реальні маршрути (`Link` замість `#collections` з перевіркою роута), додати scroll-to-top при переході між сторінками.
   - Уніфікувати бренд (**Klei Works**) по всьому проєкту.
   - Підключити спільний [Footer.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Footer.tsx) на всіх сторінках і замінити всі `href="#"` на робочі маршрути.
3. **Реалізувати відсутні сторінки (довести до 6–7 сторінок):**
   - `/collections/:slug` (`ProductDetailPage.tsx`) — картка виробу, характеристики, перехід з карток у [CollectionsPage.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/pages/CollectionsPage.tsx), кнопка «Inquire / Order» з переходом на `/contact?product=...`.
   - `/philosophy` (`PhilosophyPage.tsx`) — розширена сторінка про глину, етапи виробництва (земля, вода, вогонь, повітря), догляд за керамікою та блок FAQ (акордеон).
   - `/contact` (`ContactPage.tsx`) — сторінка замовлень, адреса/години студії, інтерактивна форма з реальною валідацією та станом відправки.
   - `*` (`NotFoundPage.tsx`) — стилізована 404 сторінка з поверненням у каталог.
4. **Повна адаптивність (320px → 1440px+):**
   - Реалізувати мобільне меню (drawer) у [Header.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Header.tsx) для `< 768px`.
   - Перевірити та виправити горизонтальний скрол (`overflow-x`), зсуви у [Hero.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Hero.tsx) (`translate-x-[-110px]`), анімацію рук у [BrandMovement.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/BrandMovement.tsx) та відступи хвиль на `320px`, `375px`, `768px`, `1024px`, `1440px`.
5. **Production-ready & Deploy:**
   - Налаштувати error boundary, перевірити `npm run build` і `npm run lint` (`oxlint`) без жодної помилки/попередження.
   - Задеплоїти на **Vercel** або **Netlify** (налаштувати `vercel.json` / `_redirects`, HTTPS, custom headers для кешування асетів та безпеки: `X-Content-Type-Options`, `Referrer-Policy`).

---

### Особа 2 — Повне SEO + Мікророзмітка + Оптимізація медіа (Core Web Vitals)
**Зона відповідальності:** технічне та контентне SEO, пререндеринг HTML, JSON-LD, оптимізація картинок і шрифтів, аудит SEO-платформами.

**Конкретні задачі:**
1. **Базове та сторіночне SEO:**
   - Оновити [index.html](file:///c:/Users/mrbl9/Downloads/clay-shop/index.html): правильний `lang`, базові метатеги, `theme-color`, favicon-набір, `preconnect` для Google Fonts (`Cormorant Garamond`, `Inter`, `Poppins` або прибрати зайвий `Poppins` на користь `Cormorant Garamond` / `Inter`).
   - Створити компонент `SeoHead.tsx` для кожної сторінки: унікальний `<title>` (50–60 символів), `<meta name="description">` (120–155 символів), `canonical`, Open Graph (`og:type`, `og:title`, `og:description`, `og:image`, `og:url`) та `twitter:card="summary_large_image"`.
2. **Pre-rendering (SSG) для SPA:**
   - Налаштувати генерацію статичних HTML-файлів для всіх маршрутів (`/`, `/collections`, `/collections/...`, `/artists`, `/philosophy`, `/contact`) на етапі `npm run build` (наприклад, postbuild скрипт або `vite-plugin-ssg` / `vite-ssg`), щоб у вихідному коді (`View Page Source`) кожної сторінки були правильні метатеги, `<h1>` і контент.
3. **Технічне SEO та семантика:**
   - Створити `public/robots.txt` та `public/sitemap.xml` (з усіма сторінками + динамічними товарами).
   - Навести лад із заголовками (`h1` -> `h2` -> `h3` без пропусків рівнів) на всіх сторінках, особливо додати єдиний чіткий `<h1>` на головній.
   - Прописати осмислені SEO-дружні `alt`-атрибути для всіх фото (включно з Pexels-зображеннями).
4. **Structured Data (JSON-LD Schema.org):**
   - `Organization` / `LocalBusiness` на головній та контактах.
   - `WebSite` на головній.
   - `BreadcrumbList` на всіх внутрішніх сторінках.
   - `Product` (назва, фото, матеріал, ціна в EUR, наявність) на сторінці виробу.
   - `Person` на сторінці `/artists`.
   - `FAQPage` на сторінці `/philosophy`.
5. **Оптимізація швидкості (Core Web Vitals — LCP, CLS, INP):**
   - Стиснути та конвертувати всі зображення з `src/assets/` у `.webp`/`.avif` (зменшити `hero-bg.jpg` з ~4 MB до < 200 KB, решту — до 40–120 KB), локалізувати або оптимізувати Pexels URL (`?auto=compress&cs=tinysrgb&w=800&fm=webp`).
   - Задати `width`, `height` (щоб CLS = 0), `loading="lazy"` + `decoding="async"` для нижніх зображень, та `<img fetchPriority="high">` для Hero-банера.
   - Підключити code-splitting (`React.lazy` + `Suspense`) для сторінок, щоб зменшити початковий JS-бандл.

---

### Особа 3 — Повне A11Y (WCAG 2.1/2.2 AA), Тестування на платформах і Презентація
**Зона відповідальності:** доступність інтерфейсу, тестування скрінрідером і клавіатурою, збір результатів **«ДО» і «ПІСЛЯ»** на різних платформах, підготовка презентації.

**Конкретні задачі:**
1. **Етап 0 (одразу на старті!): Зафіксувати бейзлайн «ДО»:**
   - Прогнати поточний сайт (локально або тимчасовий білд) через ключові SEO та A11Y інструменти, зберегти скріншоти низьких/середніх оцінок і списки помилок — це зробить презентацію максимально переконливою.
2. **Клавіатурна навігація та семантика A11Y:**
   - Додати **Skip to main content** посилання першим елементом сторінки.
   - Забезпечити коректні HTML5 landmarks (`<header>`, `<nav aria-label="...">`, `<main id="main-content">`, `<footer>`) на **усіх** сторінках.
   - У [App.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/App.tsx) / [Hero.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/Hero.tsx) прибрати порожній `<section className="h-screen w-full" />` або переробити позиціонування Hero так, щоб фокус і скрінрідер читали контент у логічному порядку.
   - Налаштувати доступне мобільне меню (кнопка з `aria-expanded`, `aria-controls`, `aria-label`, закриття по `Escape`, повернення фокусу на кнопку) та доступний FAQ-акордеон.
   - Замінити `cursor-pointer` на `<div>` карток у [CollectionsPage.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/pages/CollectionsPage.tsx) на семантичні `<Link>`/`<a>`, додати `aria-pressed` для кнопок фільтрів і `aria-live="polite"` для лічильника знайдених виробів.
3. **Доступність форм, контрастність та Reduced Motion:**
   - Додати `<label>` (або візуально приховані `sr-only` + видимі підписи), `aria-describedby` для помилок валідації та `role="status"` при успішній відправці у [GetInTouch.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/GetInTouch.tsx), [BrandMovement.tsx](file:///c:/Users/mrbl9/Downloads/clay-shop/src/components/BrandMovement.tsx) та на `/contact`.
   - Прибрати `focus:outline-none` без альтернативи — додати чіткий `:focus-visible` контур на всіх інтерактивних елементах (кнопки, посилання, інпути).
   - Перевірити контрастність усіх пар текст/фон (підсилити `stone-400` → `stone-600`, прибрати низькоконтрастні `/35`, `/40`, `/45`, `/55` у футері, плейсхолдерах та на коричневих/бежевих секціях до мінімум **4.5:1** для звичайного тексту і **3:1** для великого).
   - Проставити `aria-hidden="true"` на декоративні SVG (`LogoMark` поруч із текстом, хвилі, контури, декоративні номери `01/02/03`), і додати `aria-label` на кнопки-іконки без тексту (соцмережі, лого-посилання, бургер).
   - Обгорнути додаток у `<MotionConfig reducedMotion="user">` та вимкнути безкінечне обертання SVG у CSS при `@media (prefers-reduced-motion: reduce)`.
4. **Тестування на платформах (після деплою фінальної версії) і створення презентації.**

---

## 3. Платформи для тестування (що прогнати і вставити у презентацію)

Щоб покрити вимогу **«результати тестування на різних платформах для прогону SEO та A11Y»**, Особі 3 (разом з Особою 2) варто зафіксувати звіти **До / Після** на такому наборі інструментів:

### Для SEO та продуктивності:
1. **Google Lighthouse (Chrome DevTools)** — Performance, SEO, Accessibility, Best Practices (окремо для Mobile і Desktop, по кожній зі сторінок).
2. **PageSpeed Insights (pagespeed.web.dev)** — реальні дані з хмари після деплою (LCP, INP, CLS).
3. **Google Rich Results Test** (`search.google.com/test/rich-results`) + **Schema Markup Validator** (`validator.schema.org`) — підтвердження валідності JSON-LD (`Product`, `Organization`, `BreadcrumbList`, `FAQPage`).
4. **OpenGraph.xyz** (або **Meta Sharing Debugger**) — скріншот того, як красиво підтягуються `og:title`, `og:description` та `og:image` для різних сторінок.
5. **Screaming Frog SEO Spider** (безкоштовна версія до 500 URL) або **Sitechecker / Ahrefs Webmaster Tools** — скан задеплоєного сайту: коди 200, відсутність 404, наявність унікальних H1/Title/Description на всіх 6+ сторінках, валідний `sitemap.xml` і `robots.txt`.
6. **W3C Markup Validation Service** (`validator.w3.org`) — валідація фінального згенерованого HTML.

### Для A11Y (Доступності):
1. **WAVE Web Accessibility Evaluation Tool** (`wave.webaim.org` або розширення) — перевірка 0 Errors, 0 Contrast Errors, структура заголовків та ARIA.
2. **axe DevTools** (Deque) — автоматичний аудит WCAG 2.1 AA / 2.2 AA (0 Critical / Serious issues).
3. **IBM Equal Access Accessibility Checker** або **ARC Toolkit** — друге незалежне джерело перевірки для порівняння.
4. **Ручне тестування (обов’язково окремий слайд!):**
   - Повна навігація тільки клавіатурою (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape` — включно з Skip-link, фільтрами, мобільним меню та формами).
   - Тест скрінрідером (**NVDA** на Windows або **VoiceOver** на macOS) — коротке відео або скріншоти дерева доступності.
   - Перевірка масштабування до **200%** і режиму **`prefers-reduced-motion`**.

---

## 4. Рекомендований графік роботи (щоб встигнути без хаосу)

| Етап | Особа 1 (Pages & Deploy) | Особа 2 (SEO & Perf) | Особа 3 (A11Y & QA/Slides) |
|---|---|---|---|
| **1. Старт (День 1)** | Створює гілки/репо, виносить `src/data/`, будує спільний `Layout` | Налаштовує `SeoHead`, оптимізує картинки з `src/assets/` | Проганяє **тести «ДО»** (Lighthouse, WAVE, axe) і зберігає скріни |
| **2. Основна розробка (День 2–3)** | Додає нові сторінки (`/collections/:slug`, `/philosophy`, `/contact`, `404`), робить адаптив і мобільне меню | Налаштовує пререндеринг (SSG), `sitemap.xml`, `robots.txt`, JSON-LD, фіксить `h1–h3` та `alt` | Додає skip-link, `MotionConfig`, `<label>`, `focus-visible`, піднімає контрастність, чистить ARIA |
| **3. Інтеграція і деплой (День 4)** | Мержить PR колег, фіксить білд/лінт, деплоїть на Vercel/Netlify, налаштовує headers & redirects | Перевіряє пререндерені HTML на проді, підправляє OG/canonical під реальний домен | Робить ручний прогін клавіатурою та NVDA на проді, фіксить дрібні баги |
| **4. Тести «ПІСЛЯ» і презентація (День 5)** | Готує тех. блок презентації (архітектура, 6 сторінок, адаптив, деплой) | Збирає звіти PageSpeed, Rich Results, Screaming Frog, порівняння ваги картинок «До/Після» | Збирає звіти WAVE, axe, Lighthouse «До/Після», верстає фінальну презентацію і готує демо |

### Структура презентації (10–12 слайдів):
1. **Титульний слайд**: Klei Works — посилання на живий деплой, QR-код, склад команди.
2. **Про проєкт та архітектура**: стек, карта сайту (6+ сторінок), що було «До» vs що додали.
3. **Адаптивність та Production-ready**: скріни Desktop / Tablet / Mobile, мобільна навігація, налаштування деплою і кешування.
4. **Оптимізація продуктивності (Core Web Vitals)**: таблиця ваги асетів «До/Після» (`3.97 MB` → WebP `< 200 KB`), скрін PageSpeed Insights.
5. **Технічне та On-Page SEO**: пререндеринг SPA, `title/description/canonical`, ієрархія `H1–H3`, `robots.txt` та `sitemap.xml`.
6. **Мікророзмітка та соцмережі**: скріни **Google Rich Results Test** (JSON-LD) та **OpenGraph.xyz**.
7. **Результати SEO-аудиту (До / Після)**: **Screaming Frog** + **Lighthouse SEO**.
8. **Доступність (A11Y / WCAG AA)**: що виправили (Skip-link, контраст, форми, `aria-*`, `prefers-reduced-motion`).
9. **Результати A11Y-тестування (До / Після)**: скріни **WAVE**, **axe DevTools**, **IBM Equal Access**.
10. **Ручне тестування**: чекліст Tab-навігації та тест у NVDA/VoiceOver.
11. **Висновки**: підсумкова таблиця всіх метрик «До / Після».
