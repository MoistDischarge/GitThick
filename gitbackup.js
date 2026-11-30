/* GitThick -> GitHub backup. Commits a JSON file to a repo via the GitHub contents API using a personal access token. */
(function(){
 var API="https://api.github.com";
 function hdr(c,raw){return{"Authorization":"Bearer "+c.token,"Accept":raw?"application/vnd.github.raw+json":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}}
 function conf(c){return{owner:c.owner,repo:c.repo,token:c.token,branch:c.branch||"main",path:(c.path||"data/gitthick-data.json").replace(/^\/+/,"")}}
 function url(c){return API+"/repos/"+encodeURIComponent(c.owner)+"/"+encodeURIComponent(c.repo)+"/contents/"+c.path.split("/").map(encodeURIComponent).join("/")}
 async function fail(r){var m="";try{m=(await r.json()).message}catch(e){}
  var hint=r.status===401?" (check the token)":r.status===403||r.status===404?" (check the token's access to this repo, and the repo name)":"";
  return new Error(r.status+(m?" "+m:"")+hint)}
 window.GitBackup={
  save:async function(c0,data){
   var c=conf(c0),sha;
   var g=await fetch(url(c)+"?ref="+encodeURIComponent(c.branch),{headers:hdr(c),cache:"no-store"});
   if(g.ok)sha=(await g.json()).sha;else if(g.status!==404)throw await fail(g);
   var body={message:"GitThick backup "+new Date().toISOString(),content:btoa(unescape(encodeURIComponent(JSON.stringify(data,null,1)))),branch:c.branch};
   if(sha)body.sha=sha;
   var r=await fetch(url(c),{method:"PUT",headers:Object.assign({"Content-Type":"application/json"},hdr(c)),body:JSON.stringify(body)});
   if(!r.ok)throw await fail(r);
  },
  load:async function(c0){
   var c=conf(c0),r=await fetch(url(c)+"?ref="+encodeURIComponent(c.branch),{headers:hdr(c,true),cache:"no-store"});
   if(r.status===404)throw new Error("No backup file found at "+c.path);
   if(!r.ok)throw await fail(r);
   return JSON.parse(await r.text());
  }
 };
})();
