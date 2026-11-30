/* GitThick cloud layer: Firebase Auth + Firestore (optional). Loaded lazily; the app works fully offline without it. */
(function(){
 var cfg=window.FIREBASE_CONFIG,C=window.Cloud={enabled:!!(cfg&&cfg.apiKey),ready:false,user:null,profile:null,err:"",_l:[]};
 var auth,db;
 function emit(){C._l.forEach(function(f){try{f()}catch(e){}})}
 C.on=function(f){C._l.push(f);return function(){C._l=C._l.filter(function(x){return x!==f})}};
 function load(s){return new Promise(function(ok,no){var e=document.createElement("script");e.src=s;e.onload=ok;e.onerror=function(){no(new Error("Could not load "+s))};document.head.appendChild(e)})}
 function need(){if(!C.user)throw new Error("Not signed in")}
 C.init=async function(){
  if(!C.enabled||C._i)return;C._i=1;
  try{
   var b="https://www.gstatic.com/firebasejs/10.12.2/";
   await load(b+"firebase-app-compat.js");await load(b+"firebase-auth-compat.js");await load(b+"firebase-firestore-compat.js");
   firebase.initializeApp(cfg);auth=firebase.auth();db=firebase.firestore();
   auth.onAuthStateChanged(async function(u){C.user=u;C.profile=null;
    if(u){try{C.profile=await C.getProfile(u.uid)}catch(e){C.err=e.message}}
    C.ready=true;emit()});
  }catch(e){C.err=e.message;C.ready=true;C._i=0;emit()}
 };
 C.signUp=function(e,p){return auth.createUserWithEmailAndPassword(e,p)};
 C.signIn=function(e,p){return auth.signInWithEmailAndPassword(e,p)};
 C.google=function(){return auth.signInWithPopup(new firebase.auth.GoogleAuthProvider())};
 C.signOut=function(){return auth.signOut()};
 C.getProfile=async function(uid){var d=await db.collection("profiles").doc(uid).get();return d.exists?d.data():null};
 C.claim=async function(name,display){
  need();name=(name||"").toLowerCase();
  if(!/^[a-z0-9_]{3,20}$/.test(name))throw new Error("Username: 3-20 letters, numbers or underscores");
  var uref=db.collection("usernames").doc(name),pref=db.collection("profiles").doc(C.user.uid);
  await db.runTransaction(async function(t){
   var s=await t.get(uref);if(s.exists)throw new Error("That username is taken");
   t.set(uref,{uid:C.user.uid});t.set(pref,{username:name,displayName:display||name,created:Date.now()});
  });
  C.profile={username:name,displayName:display||name};emit();
 };
 C.pull=async function(){
  need();var u=db.collection("users").doc(C.user.uid);
  var r=await Promise.all([u.get(),u.collection("logs").get()]);
  return{meta:r[0].exists?r[0].data():null,logs:r[1].docs.map(function(d){try{return JSON.parse(d.data().json)}catch(e){return null}}).filter(Boolean)};
 };
 C.pushMeta=function(o){need();return db.collection("users").doc(C.user.uid).set(Object.assign({},o,{updated:Date.now()}),{merge:true})};
 C.pushLog=function(l){need();return db.collection("users").doc(C.user.uid).collection("logs").doc(l.id).set({id:l.id,date:l.date,json:JSON.stringify(l)})};
 C.delLog=function(id){need();return Promise.all([
  db.collection("users").doc(C.user.uid).collection("logs").doc(id).delete(),
  db.collection("profiles").doc(C.user.uid).collection("feed").doc(id).delete()])};
 C.publish=function(l,f){need();return db.collection("profiles").doc(C.user.uid).collection("feed").doc(l.id).set(f)};
 C.follow=async function(name){
  need();name=(name||"").toLowerCase().replace(/^@/,"").trim();
  var u=await db.collection("usernames").doc(name).get();if(!u.exists)throw new Error("No user @"+name);
  var uid=u.data().uid;if(uid===C.user.uid)throw new Error("That's you!");
  var p=await C.getProfile(uid);
  await db.collection("profiles").doc(C.user.uid).collection("following").doc(uid).set({username:name,displayName:(p&&p.displayName)||name,since:Date.now()});
 };
 C.unfollow=function(uid){need();return db.collection("profiles").doc(C.user.uid).collection("following").doc(uid).delete()};
 C.following=async function(){need();var s=await db.collection("profiles").doc(C.user.uid).collection("following").get();return s.docs.map(function(d){return Object.assign({uid:d.id},d.data())})};
 C.feed=async function(list){
  var out=[];
  await Promise.all(list.slice(0,30).map(async function(f){
   try{var s=await db.collection("profiles").doc(f.uid).collection("feed").orderBy("date","desc").limit(5).get();
    s.docs.forEach(function(d){out.push(Object.assign({},d.data(),{uid:f.uid,username:f.username,displayName:f.displayName}))})}catch(e){}
  }));
  return out.sort(function(a,b){return b.date-a.date}).slice(0,40);
 };
})();
