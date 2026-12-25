// Verbindung zwischen Fernseher und Handys über öffentliche MQTT-Vermittler. Wird vor app.js geladen.
// Alles ist Ende-zu-Ende verschlüsselt (AES-GCM). Schlüssel und Kanalname entstehen aus dem Code auf dem Fernseher,
// der Code selbst wird nie übertragen. Wer ihn nicht kennt, kann weder mitlesen noch mitspielen.
var subtle=window.crypto&&crypto.subtle,CODE=/^[AB][A-Z0-9]{8}$/,vaults={};
function vault(c){
 if(!vaults[c])vaults[c]=subtle.importKey("raw",new Uint8Array(utf8(c)),"PBKDF2",false,["deriveBits"]).then(function(k){
  return subtle.deriveBits({name:"PBKDF2",salt:new Uint8Array(utf8("wissen-macht-macht-v1")),iterations:100000,hash:"SHA-256"},k,384);
 }).then(function(b){
  var u=new Uint8Array(b),t="";for(var i=0;i<16;i++)t+=("0"+u[i].toString(16)).slice(-2);
  return subtle.importKey("raw",u.slice(16),"AES-GCM",false,["encrypt","decrypt"]).then(function(k){return{t:"wissen-macht-macht/"+t+"/",k:k}});
 });
 return vaults[c];
}
function cleanCode(s){return String(s).toUpperCase().replace(/[^A-Z0-9]/g,"")}
function spaced(c){return c.replace(/(...)(?=.)/g,"$1 ")}
var TE=window.TextEncoder&&new TextEncoder(),TD=window.TextDecoder&&new TextDecoder();
function utf8(s){if(TE)return Array.prototype.slice.call(TE.encode(s));return unescape(encodeURIComponent(s)).split("").map(function(c){return c.charCodeAt(0)})}
function str(s){var b=utf8(s);return[b.length>>8,b.length&255].concat(b)}
function packet(type,body){var n=body.length,l=[];do{var d=n%128;n=Math.floor(n/128);l.push(n?d|128:d)}while(n);return new Uint8Array([type].concat(l,body))}
function text(b){if(TD)return TD.decode(b);var s="";for(var i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return decodeURIComponent(escape(s))}
function connect(url,key,sub,onOpen,onMsg,onClose){
 var ws,ok=false,dead=false,buf=[],last=Date.now(),timer,rx=Promise.resolve(),tx=Promise.resolve();
 function end(){if(dead)return;dead=true;clearInterval(timer);try{ws.close()}catch(e){}onClose(ok)}
 try{ws=new WebSocket(url,"mqtt")}catch(e){setTimeout(end,0);return{send:function(){},close:function(){dead=true}}}
 function read(u){
  if(u.length<29||u.length>200000)return;
  rx=rx.then(function(){return subtle.decrypt({name:"AES-GCM",iv:u.subarray(0,12)},key,u.subarray(12))}).then(function(p){
   var x=JSON.parse(text(new Uint8Array(p)));if(x&&typeof x==="object"&&!dead)onMsg(x);
  }).catch(function(e){if(e&&e.name!=="OperationError"&&window.console)console.log(e)});
 }
 ws.binaryType="arraybuffer";
 ws.onopen=function(){ws.send(packet(16,str("MQTT").concat([4,2,0,60],str("wm"+Math.random().toString(36).slice(2,14)))))};
 ws.onclose=ws.onerror=end;
 ws.onmessage=function(e){
  last=Date.now();buf=buf.concat(Array.prototype.slice.call(new Uint8Array(e.data)));
  while(buf.length>1){
   var len=0,m=1,i=1,d;do{if(i>=buf.length)return;d=buf[i++];len+=(d&127)*m;m*=128}while(d&128);
   if(buf.length<i+len)return;
   var t=buf[0]>>4,b=buf.slice(i,i+len);buf=buf.slice(i+len);
   if(t===2){if(b[1]){end();return}ws.send(packet(130,[0,1].concat(str(sub),[0])))}
   else if(t===9){ok=true;onOpen()}
   else if(t===3)read(new Uint8Array(b.slice(2+(b[0]<<8)+b[1])));
  }
 };
 timer=setInterval(function(){
  var idle=Date.now()-last;
  if(idle>(ok?45000:8000)){end();return}
  if(ok&&ws.readyState===1&&idle>15000)ws.send(new Uint8Array([192,0]));
 },4000);
 return{send:function(topic,o){
  var iv=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(utf8(JSON.stringify(o)));
  tx=tx.then(function(){return subtle.encrypt({name:"AES-GCM",iv:iv},key,d)}).then(function(c){
   if(ok&&!dead&&ws.readyState===1)ws.send(packet(48,str(topic).concat(Array.prototype.slice.call(iv),Array.prototype.slice.call(new Uint8Array(c)))));
  }).catch(function(){});
 },close:function(){dead=true;clearInterval(timer);try{ws.close()}catch(e){}}};
}
