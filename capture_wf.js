const puppeteer = require('puppeteer-core');
const path = require('path');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const DIR = '/Users/yeeun/Desktop/call';
const OUT = path.join(DIR, '와이어프레임');
function sanitize(s){ return s.replace(/[·.]/g,'').replace(/[^\w가-힣]+/g,'_').replace(/^_+|_+$/g,'').slice(0,42); }
(async()=>{
  const b = await puppeteer.launch({ executablePath: CHROME, headless:'new', args:['--no-sandbox','--hide-scrollbars'] });
  const p = await b.newPage();
  await p.setViewport({ width:1500, height:1000, deviceScaleFactor:2 });
  await p.goto('file://'+path.join(DIR,'wireframe.html'), { waitUntil:'networkidle0' });
  await new Promise(r=>setTimeout(r,350));
  const phones = await p.$$('.phone');
  let i=0;
  for(const ph of phones){ i++;
    const name = await ph.evaluate(el=>{ const c=el.closest('.col'); const l=c?c.querySelector('.label'):null; return l?l.textContent.trim():'wf'; });
    await ph.screenshot({ path: path.join(OUT, String(i).padStart(2,'0')+'_'+sanitize(name)+'.jpg'), type:'jpeg', quality:92 });
    console.log('saved', name);
  }
  await b.close(); console.log('DONE', i);
})();
