'use strict';
// Regenerates the Android TV launcher banner from branding/logo.svg.
// Usage: NODE_PATH=<global node_modules> node tools/render_brand.cjs   (needs playwright + chromium)
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),logo=fs.readFileSync(path.join(root,'branding/logo.svg'),'utf8');
const html=`<body style="margin:0;width:640px;height:360px;background:radial-gradient(circle at 18% 40%,#16301c 0,#0c1116 62%);display:flex;align-items:center;font-family:'Helvetica Neue',Arial,sans-serif;overflow:hidden">
<div style="margin-left:46px;width:150px;height:150px;flex:none">${logo.replace('<svg ','<svg width="150" height="150" ')}</div>
<div style="margin-left:30px;color:#f0f3f4"><div style="font-size:50px;font-weight:700;letter-spacing:-1px;line-height:1">CasaNotify <span style="color:#a3e635">TV</span></div>
<div style="margin-top:14px;font-size:17px;letter-spacing:2.6px;color:#a3e635">AVISOS DA SUA CASA NA TV</div></div></body>`;
(async()=>{const browser=await chromium.launch({args:['--no-sandbox','--disable-gpu']});const page=await browser.newPage({viewport:{width:640,height:360}});await page.setContent(html);await page.screenshot({path:path.join(root,'app/src/main/res/drawable-nodpi/tv_banner.png')});await browser.close();console.log('tv_banner.png updated');})();
