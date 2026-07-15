const puppeteer = require('puppeteer-core');
const path = require('path');

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const DIR = '/Users/yeeun/Desktop/call';
const OUT = path.join(DIR, 'ui');
const files = ['mockup_full.html', 'home_brand_compare.html', 'person_compare.html', 'swipe_proto.html'];

// expand phones so full screen content shows (no internal scroll clipping)
const css = `
  .phone{height:auto !important; min-height:600px;}
  .scr{overflow:visible !important; height:auto !important; flex:0 0 auto !important;}
  .call,.ob{height:auto !important; min-height:560px;}
  .sheetwrap{height:600px !important;}
  .deck{min-height:380px; position:relative;}
`;

function sanitize(s){
  return s.replace(/[·.]/g,'').replace(/[^\w가-힣]+/g,'_').replace(/^_+|_+$/g,'').slice(0,42);
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: ['--no-sandbox', '--hide-scrollbars']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1500, height: 1000, deviceScaleFactor: 2 });
  let idx = 0;
  for (const f of files) {
    const url = 'file://' + path.join(DIR, f);
    await page.goto(url, { waitUntil: 'networkidle0' });
    await page.addStyleTag({ content: css });
    await new Promise(r => setTimeout(r, 400));
    const phones = await page.$$('.phone');
    for (const ph of phones) {
      idx++;
      const name = await ph.evaluate(el => {
        const col = el.closest('.col');
        let lbl = col ? col.querySelector('.label') : null;
        if (!lbl) lbl = document.querySelector('h1.page') || document.querySelector('h1');
        return lbl ? lbl.textContent.trim() : 'screen';
      });
      const file = path.join(OUT, String(idx).padStart(2, '0') + '_' + sanitize(name) + '.jpg');
      await ph.screenshot({ path: file, type: 'jpeg', quality: 92 });
      console.log('saved', file);
    }
  }
  await browser.close();
  console.log('DONE total', idx, 'screens');
})();
