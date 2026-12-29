import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';import {createHash} from 'node:crypto';
const rd=p=>readFileSync(p,'utf8');const css=rd('src/styles.css');const js=rd('src/core.mjs').replace(/^export /gm,'')+'\n'+rd('src/app.mjs').replace(/^import .*\n/,'');
const hash=s=>'sha256-'+createHash('sha256').update(s).digest('base64');
const csp='default-src \'none\'; script-src \''+hash(js)+'\'; style-src \''+hash(css)+'\'; img-src data:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'; object-src \'none\'';
const html=rd('src/index.html').replace('<meta charset="utf-8">','<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+csp+'">').replace('/*STYLES*/',()=>css).replace('/*SCRIPTS*/',()=>js);
mkdirSync('dist',{recursive:true});writeFileSync('dist/index.html',html);console.log('Built dist/index.html, '+Buffer.byteLength(html)+' bytes, no external resources.');
