const assert=require('assert')
let db={},token='test',storeKey='gc:1',api='https://test/auth/v1/',apikey='',window={addEventListener(){}},document={getElementById(){},activeElement:{matches(){return false}}},location={hash:''},save=()=>{},render=()=>{},cloud={}
async function fetch(url,opts){if(opts.body)for(let row of JSON.parse(opts.body))cloud[row.item]=row.value;return {ok:true,json:async()=>Object.keys(cloud).map(item=>({item,value:cloud[item]}))}}
let generation=0,chain=Promise.resolve(),cloudState=''
function report(s){cloudState=s;let el=document.getElementById('cloud');if(el)el.textContent=s}
function syncProgress(){
 if(!token)return
 const g=generation,auth=token,id=storeKey.slice(3)
 chain=chain.then(async()=>{
 if(g!==generation)return
 const headers={apikey,Authorization:'Bearer '+auth,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'}
 const url=api.replace('/auth/v1/','/rest/v1/member_progress')
 try{
 report('Syncing…')
 let pending={...(db.pending||{})}
 let rows=Object.keys(pending).map(item=>({user_id:id,item,value:pending[item]}))
 if(rows.length&&!(await fetch(url,{method:'POST',headers,body:JSON.stringify(rows)})).ok)throw Error()
 let r=await fetch(url+'?select=item,value',{headers})
 if(!r.ok)throw Error()
 let items=await r.json()
 if(g!==generation)return
 for(let k in pending)if(db.pending[k]===pending[k])delete db.pending[k]
 for(let {item,value} of items)if(!(item in (db.pending||{})))db[item]=value
 save();cloudState='Account synced'
 if(!document.activeElement.matches('input,select')&&!location.hash.startsWith('#q'))render()
 report(cloudState)
 }catch{if(g===generation)report('Sync pending • Reconnect or sign in again')}
 })
}
window.addEventListener('online',syncProgress)
function importGuest(){
 if(!token||!confirm('Copy guest bookmarks and progress from this app into your account? Only import your own records.'))return
 let guest=JSON.parse(localStorage.getItem('gram1')||'{}')
 db.pending=db.pending||{}
 for(let k of Object.keys(guest))if(/^(saved|stage|doc)\d+$/.test(k)&&!(k in db))db.pending[k]=db[k]=guest[k]
 save();syncProgress()
}
async function resend(){
 let email=document.querySelector('[name=nameId]').value.trim()
 if(!email.includes('@'))return message('Type your registered email first.')
 try{await request('resend',{type:'signup',email});message('Check your inbox and spam folder.')}catch{message('Unable to resend now. Try later.')}
}
;(async()=>{db.pending={saved0:true,stage3:5,doc10:true,ta:true};syncProgress();await chain;assert.equal(cloud.stage3,5);db={};syncProgress();await chain;assert(db.saved0&&db.ta&&db.doc10);console.log('sync simulation passed')})()
