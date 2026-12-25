import { chromium } from '@playwright/test';
const browser = await chromium.launch({channel:'chrome',headless:true});
const page = await browser.newPage();
const failures=[];
page.on('pageerror',e=>failures.push(e.message));
for(const width of [320,375,390,414,768,1024,1440]){
 await page.setViewportSize({width,height:1000});
 await page.goto('http://localhost:3100',{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 if(overflow)failures.push(`Overflow ${width}`);
 console.log(JSON.stringify({width,overflow,h1:await page.locator('h1').count(),sections:await page.locator('main>section').count()}));
 if([390,1440].includes(width)){await page.screenshot({path:`research/site-${width}.png`,fullPage:true});await page.screenshot({path:`research/hero-${width}.png`});}
}
await page.setViewportSize({width:390,height:844});
await page.getByRole('button',{name:'فتح القائمة'}).click();
await page.locator('#mobile-menu').getByRole('link',{name:'ماذا ستتعلم؟'}).click();
if(await page.locator('#mobile-menu').count())failures.push('Mobile menu did not close');
await page.locator('#question-3').click();
if(await page.locator('#question-3').getAttribute('aria-expanded')!=='true')failures.push('FAQ did not open');
if(await page.locator('form,input').count())failures.push('Unexpected form');
const subscribe=await page.locator('main a.button').evaluateAll(els=>els.map(e=>e.getAttribute('href')));
if(!subscribe.length||new Set(subscribe).size!==1)failures.push('Subscribe buttons: '+JSON.stringify(subscribe));
if(subscribe[0]?.startsWith('#')&&!await page.locator(subscribe[0]).count())failures.push('Subscribe target missing');
await page.emulateMedia({reducedMotion:'reduce'});await page.goto('http://localhost:3100');if(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior)!=='auto')failures.push('Reduced motion');
console.log(JSON.stringify({subscribe,failures}));await browser.close();if(failures.length)process.exit(1);
