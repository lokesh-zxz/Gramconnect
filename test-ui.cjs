const {JSDOM}=require('jsdom'), assert=require('assert')
let errors=[],w=new JSDOM(require('fs').readFileSync('assets/index.html','utf8'),{url:'https://gramconnect.invalid',runScripts:'dangerously',beforeParse(w){w.scrollTo=()=>{};w.fetch=async()=>({ok:false});w.addEventListener('error',e=>errors.push(e.message))}}).window
const q=s=>w.document.querySelector(s),all=s=>[...w.document.querySelectorAll(s)],tick=()=>new Promise(r=>setTimeout(r,20))
async function click(s){assert(q(s),s);q(s).click();await tick()}
;(async()=>{await tick();await click('.show');assert.equal(q('#pass').type,'text');await click('[onclick*="register="]');assert(q('[name=mail]'));assert(!q('[onclick*="enter(null)"]'))
let user={user:{email:'test@example.com',id:'test',user_metadata:{}},access_token:'fake'}
let saved={}
w.request=async(path,b)=>{if(path==='verify'&&b.token!=='123456')throw Error();return user}
w.rpc=async(a,x,d)=>{if(x==='start')return 'ticket';if(x==='verify')return true;if(x==='read')return {revision:0,value:saved};if(x==='save'){saved=d.body;return 1}}
await w.startMail(user)
async function check(code){q('[name=pin]').value=code;await w.verifyMail({target:q('form'),preventDefault(){}})}
await check('111111');assert(!q('nav'));await check('123456');await tick()
w.go('profile');await tick();assert(q('#privateForm'));q('[name=full]').value='Sample Person';w.extra({num:'FAKE'});await w.saveVault({target:q('#privateForm'),preventDefault(){}})
assert.equal(saved.full,'Sample Person');assert(!JSON.stringify(w.localStorage).includes('Sample Person'));w.go('home');await tick()
assert.equal(all('.cats button').length,6)
for(let i=0;i<6;i++){w.choose(i);await tick();console.log(i,all('article').length);assert(all('article').length)}
w.choose(-1);await tick();assert.equal(all('article').length,14);await click('.bookmark');await click('.open');await click('.primary');q('input').value=62;await click('.primary');await click('.card');await click('.card');assert(q('section').textContent.includes('Potential match'));await click('.primary');await click('input');await click('nav button');assert(q('section').textContent.includes('Continue'));await click('header button');await click('nav button:nth-child(3)');assert.equal(all('article').length,1);await click('nav button:last-child');assert(q('section .note'));assert(!q('main').innerHTML.includes('undefined'));await click('section .card');assert(q('#pass'));assert.deepEqual(errors,[]);console.log('PASS')})().catch(e=>{console.log(errors,e);process.exitCode=1})
