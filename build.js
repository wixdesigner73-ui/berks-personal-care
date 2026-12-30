// Builds the four pages and styles.css into the repo root: node build.js
const fs = require('fs');
const path = require('path');
const out = (f, s) => fs.writeFileSync(path.join(__dirname, f), s);

// Unsplash photos (hotlinked, free Unsplash License)
const P = {
  hero: 'photo-1702648156180-25d8be9c9527',
  veterans: 'photo-1761839258605-d1b118266ccc',
  personal: 'photo-1765896387387-0538bc9f997e',
  respite: 'photo-1762955911431-4c44c7c3f408',
  more: 'photo-1773227055624-07b515ba87c5',
  intro: 'photo-1765896387377-e293914d1e69',
  assess: 'photo-1666887360726-f55472d96c34',
  knit: 'photo-1762955911769-d652ceaa94bb',
  smile: 'photo-1765896387398-1e1ae8d2eb85',
  garden: 'photo-1658314755707-1fbdf7c40145',
};
const img = (k, w, alt, cls = '', extra = '') =>
  `<img${cls ? ` class="${cls}"` : ''} src="https://images.unsplash.com/${P[k]}?auto=format&fit=crop&q=80&w=${w}${extra}" alt="${alt}">`;

const arrow = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 9.500 9.500 2.500M3.500 2.500h6v6"/></svg>';
const NAV = [['index.html', 'Home'], ['about.html', 'About Us'], ['services.html', 'Services'],
  ['contact.html#careers', 'Careers'], ['services.html#resources', 'Resources'], ['contact.html', 'Contact Us']];
const LOREM = 'These texts are temporary and will soon be replaced with more details about our business.';

const page = (file, title, body) => out(file, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${title} | Berks Personal Care LLC</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Gloock&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<div class="page">
<header class="side">
  <a class="logo" href="index.html"><b>Berks</b><span>Personal Care</span><em>LLC</em></a>
  <button class="burger" aria-label="Open menu" aria-expanded="false">&#9776;</button>
  <nav>${NAV.map(([h, t]) => `<a href="${h}"${h === file ? ' class="on" aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
</header>
<div class="tools">
  <select aria-label="Select language"><option value="">Select Language</option><option value="es">Español</option><option value="fr">Français</option><option value="ur">اردو</option><option value="zh-CN">中文</option></select>
  <small>Powered by Google Translate</small>
  <div class="social"><span aria-label="Facebook">f</span><span aria-label="X">𝕏</span></div>
</div>
<main>
${body}
</main>
${footer()}
</div>
<script src="main.js"></script>
</body>
</html>
`);

const footer = () => `<footer>
  <svg class="top" viewBox="0 0 483 78" preserveAspectRatio="none" aria-hidden="true"><path fill="#6a843a" d="M0 6C45 2 95 14 140 36S245 74 300 66 395 10 483 22V78H0Z"/></svg>
  <div class="body"><div class="wrap">
    <div class="contact">
      <div class="eyebrow">&#9829; Get In Touch</div>
      <h2>Contact<br>Information</h2>
      <p>${LOREM}</p>
      <ul>
        <li>Phone: <a href="tel:+14845295378">484-529-5378</a></li>
        <li>Email: info@example.com</li>
        <li>Location: 123 Street Name, Suite 8, Sinking Spring, PA 19608</li>
      </ul>
    </div>
    <div class="flinks">${[0, 3, 1, 4, 2, 5].map(i => `<a href="${NAV[i][0]}">${NAV[i][1]}</a>`).join('')}</div>
    <div class="legal"><b>Berks Personal Care LLC</b><span>&copy; Copyright 2026</span><span>Privacy Policy</span></div>
    <div class="map"><iframe title="Map of Sinking Spring, PA" loading="lazy" src="https://maps.google.com/maps?q=Sinking%20Spring%2C%20PA%2019608&z=13&output=embed"></iframe></div>
  </div></div>
</footer>`;

const heading = (eyebrow, title, text = '') => `<div class="head"><div class="heart">&#9829;</div><div class="eyebrow">${eyebrow}</div><h2>${title}</h2>${text ? `<p>${text}</p>` : ''}</div>`;

const captcha = '<div class="captcha"><span>reCAPTCHA</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.500-5.800M18 2v5h-5"/></svg></div>';
const form = (extra = '') => `<form>
  <input name="name" placeholder="*Full Name" aria-label="Full name" required>
  <input name="email" type="email" placeholder="*Email Address" aria-label="Email address" required>
  ${extra || '<textarea name="message" rows="1" placeholder="Message(s)" aria-label="Message"></textarea>'}
  <div class="formfoot">
    <label><input type="checkbox" required> By submitting this form you agree to the terms of the Privacy Policy.</label>
    <div class="right">${captcha}<button class="btn" type="submit">Submit ${arrow}</button></div>
  </div>
  <p class="sent" role="status"></p>
</form>`;

const card = (a, b, k, href, dark) => `<a class="card${dark ? ' dark' : ''}" href="${href}">
  <h3><small>${a}</small>${b}</h3><p>These texts are temporary and will soon be.</p>
  <span class="arrow">${arrow}</span>${img(k, 500, `${a} ${b}`, '', '&h=500&crop=faces')}
</a>`;

/* ---------- Home ---------- */
page('index.html', 'Home', `
<section class="hero">
  ${img('hero', 1800, 'Caregiver and senior man looking through a book together', 'photo')}
  <svg class="wave" viewBox="0 0 483 75" preserveAspectRatio="none" aria-hidden="true"><path fill="#fdf8ef" d="M0 20C55 10 120 14 175 34S245 68 285 62 345 30 395 34 455 66 483 62V75H0Z"/></svg>
  <div class="wrap">
    <div class="hero-card">
      <div class="eyebrow">Warmth and Care</div>
      <h1>Brought to Your<span>Home</span></h1>
      <a class="round" href="about.html">Learn Who<b>We Are</b></a>
      <div class="dots"><i></i><i></i><i></i><i></i></div>
    </div>
  </div>
</section>
<section class="services">
  ${heading('Services We Offer', 'Home Care That’s Tailored to Your Needs', `${LOREM} We are excited to post contents.`)}
  <div class="cards">
    ${card('Veterans', 'Care', 'veterans', 'services.html#veterans')}
    ${card('Personal', 'Care', 'personal', 'services.html#personal')}
    ${card('Respite', 'Care', 'respite', 'services.html#respite')}
    ${card('More', 'Services', 'more', 'services.html', true)}
  </div>
</section>
<section class="intro">
  <div class="band"></div>
  <div class="wrap">
    <div class="text">
      <div class="eyebrow">&#9829; Experience Heartfelt Care with</div>
      <h2>Berks<small>Personal Care LLC</small></h2>
      <p>${LOREM} We are excited to post contents on the website. This space is reserved for more information about this company. To show you the volume of content.</p>
      <p>${LOREM}</p>
    </div>
  </div>
  ${img('intro', 1100, 'Smiling caregiver with a senior woman', 'side-photo')}
</section>
<section class="mission">
  <div class="wrap">
    <div class="assess">
      <h3>Free In-Home<span>Assessment</span></h3>
      <p>These texts are temporary and will soon be.</p>
      <a class="arrow" href="contact.html" aria-label="Request a free assessment">${arrow}</a>
      ${img('assess', 700, 'Nurse checking a senior man’s blood pressure', '', '&h=700&crop=faces')}
    </div>
    <div class="text">
      <div class="eyebrow">&#9829; We Are Committed</div>
      <h2>Our Mission Statement</h2>
      <p>${LOREM} We are excited to post contents on the website. This space is reserved for more.</p>
      <p>To show you the volume of content that will be used on this particular page. ${LOREM}</p>
      <a class="btn" href="about.html">Learn More About Us ${arrow}</a>
    </div>
  </div>
</section>
<section class="message">
  ${heading('Need Assistance?', 'Send Us a Message', `${LOREM} We are excited to post contents.`)}
  ${form()}
</section>`);

/* ---------- inner pages ---------- */
const banner = (eyebrow, title, k) => `<section class="banner">
  ${img(k, 1800, '', 'photo')}
  <div class="title"><div class="eyebrow">&#9829; ${eyebrow}</div><h1>${title}</h1></div>
  <svg class="wave" viewBox="0 0 483 34" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff" d="M0 8C70-4 130 30 230 28S390 0 483 16V34H0Z"/></svg>
</section>`;
const cta = `<section class="sec green cta"><div class="in"><h2>Free In-Home Assessment</h2><p>${LOREM}</p><a class="btn" href="contact.html">Contact Us ${arrow}</a></div></section>`;
const tiles = list => `<div class="tiles">${list.map(([h, p, n]) => `<div class="tile">${n ? `<b>${n}</b>` : ''}<h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`;

page('about.html', 'About Us', `
${banner('Who We Are', 'About Us', 'garden')}
<section class="sec"><div class="in split">
  <div><div class="eyebrow">&#9829; Experience Heartfelt Care with</div><h2>Berks Personal Care LLC</h2>
    <p>${LOREM} We are excited to post contents on the website. This space is reserved for more information about this company.</p>
    <p>${LOREM}</p>
    <a class="btn" href="services.html">Our Services ${arrow}</a></div>
  ${img('smile', 1000, 'Caregiver talking with a senior in an armchair')}
</div></section>
<section class="sec cream"><div class="in">
  ${heading('We Are Committed', 'Mission, Vision &amp; Values')}
  ${tiles([['Our Mission', LOREM], ['Our Vision', LOREM], ['Our Values', LOREM]])}
</div></section>
<section class="sec"><div class="in split alt">
  ${img('knit', 1000, 'Caregiver knitting with two senior women')}
  <div><div class="eyebrow">&#9829; Why Families Choose Us</div><h2>Care That Feels Like Home</h2>
    <p>${LOREM}</p>
    <ul class="checks"><li>Personalized care plans</li><li>Compassionate caregivers</li><li>Flexible scheduling</li><li>Family communication</li><li>Safety at home</li><li>Dignity and respect</li></ul></div>
</div></section>
${cta}`);

const service = (id, eyebrow, title, k, items, alt) => {
  const text = `<div><div class="eyebrow">&#9829; ${eyebrow}</div><h2>${title}</h2><p>${LOREM} This space is reserved for more information about this service.</p>
    <ul class="checks">${items.map(i => `<li>${i}</li>`).join('')}</ul><a class="btn" href="contact.html">Request This Service ${arrow}</a></div>`;
  const pic = img(k, 1000, title);
  return `<section class="sec${alt ? ' cream' : ''}" id="${id}"><div class="in split${alt ? ' alt' : ''}">${alt ? pic + text : text + pic}</div></section>`;
};

page('services.html', 'Services', `
${banner('Services We Offer', 'Our Services', 'respite')}
${service('veterans', 'For Those Who Served', 'Veterans Care', 'veterans', ['Daily living support', 'Companionship', 'Medication reminders', 'Appointment escort'])}
${service('personal', 'Everyday Support', 'Personal Care', 'personal', ['Bathing and grooming', 'Dressing assistance', 'Mobility support', 'Meal preparation'], true)}
${service('respite', 'Rest for Family Caregivers', 'Respite Care', 'more', ['Short-term relief', 'Flexible hours', 'Supervision', 'Light housekeeping'])}
<section class="sec cream" id="resources"><div class="in">
  ${heading('More Services', 'Helpful Resources &amp; Extras', LOREM)}
  ${tiles([['Companion Care', LOREM], ['Homemaking', LOREM], ['Errands &amp; Transportation', LOREM]])}
</div></section>
${cta}`);

page('contact.html', 'Contact Us', `
${banner('Get In Touch', 'Contact Us', 'intro')}
<section class="sec"><div class="in info">
  <div class="tile"><h3>Call Us</h3><p><a href="tel:+14845295378">484-529-5378</a></p></div>
  <div class="tile"><h3>Email Us</h3><p>info@example.com</p></div>
  <div class="tile"><h3>Visit Us</h3><p>123 Street Name, Suite 8, Sinking Spring, PA 19608</p></div>
</div></section>
<section class="sec cream"><div class="in">
  ${heading('Need Assistance?', 'Send Us a Message', LOREM)}
  ${form(`<div class="field"><input name="phone" type="tel" placeholder="Phone Number" aria-label="Phone number">
    <select name="service" aria-label="Service"><option>Veterans Care</option><option>Personal Care</option><option>Respite Care</option><option>Free In-Home Assessment</option></select></div>
  <textarea name="message" placeholder="Message(s)" aria-label="Message"></textarea>`)}
</div></section>
<section class="sec" id="careers"><div class="in">
  ${heading('Careers', 'Join Our Caring Team', LOREM)}
  ${tiles([['Apply', 'Send your name and contact details using the form above.', '01'], ['Interview', LOREM, '02'], ['Start Caring', LOREM, '03']])}
</div></section>`);

// styles.css: "12m" in src/style.css means 12 mockup pixels
const css = fs.readFileSync(path.join(__dirname, 'src/style.css'), 'utf8')
  .replace(/(?<![\w#.-])(-?\d*\.?\d+)m(?![\w-])/g, 'calc($1 * var(--u))');
out('styles.css', css);

out('main.js', `const side = document.querySelector('.side');
const burger = document.querySelector('.burger');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', side.classList.toggle('open')));

document.querySelector('.tools select').addEventListener('change', e => {
  if (e.target.value) location.href = 'https://translate.google.com/translate?sl=en&tl=' + e.target.value + '&u=' + encodeURIComponent(location.href);
});

// Design preview: the forms have no backend, so nothing is sent anywhere.
document.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  f.reset();
  f.querySelector('.sent').textContent = 'This is a design preview, so your message was not sent.';
}));
`);
console.log('built');
