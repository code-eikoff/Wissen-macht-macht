// Stellt zusammen, was aufgenommen werden soll: [Dateiname, Text mit Regie, Art]. Erst die Sprüche, dann die Fragen quer durch alle Themen.
import fs from "fs";import vm from "vm";
const c={Math,String,Object,Number,JSON,console};c.window=c;vm.createContext(c);
for(const f of ["sprueche.js","sprueche2.js","sprueche3.js","sprueche4.js","sprueche5.js","figuren.js","emoji.js","party.js","spiele.js","quellen.js","fragen1.js","fragen2.js","fragen3.js","fragen4.js","schwarz.js","zahlen.js"]){try{vm.runInContext(fs.readFileSync(f,"utf8"),c)}catch(e){if(f!=="figuren.js"||!c.FIGUREN)console.error(f,e.message)}}
const aus=[],da={},dazu=(t,a)=>{const n=vm.runInContext("tonname",c)(t);if(da[n]){if(da[n]!==t)console.error("doppelt:",t);return}da[n]=t;aus.push([n,t,a])};
// Persönliches zuerst: Figuren und Namen, dann die Du-Sprüche, dann der Rest
for(const f of vm.runInContext("FIGUREN",c)){const n=vm.runInContext("tonname",c)(f.n+"!");da[n]=1;aus.push([n,f.n.replace("R-0-LF","Rolf").replace("404","Vier-Null-Vier")+"!","name"])}for(const n of vm.runInContext("NAMEN",c))dazu(n+"!","name");
const S=vm.runInContext("SPRUECHE",c);for(const k of ["auf","ab","vor"])S[k].forEach(z=>dazu(z.s,"kurz"));const wie=k=>/^(du:|zeit|warte|weiter|eile|halb|gleich)/.test(k)?0:/^d:/.test(k)?2:1;// Reihum durch alle Gruppen, damit es zu jeder Situation möglichst bald etwas zu hören gibt
const KS=Object.keys(S).sort((a,b)=>wie(a)-wie(b));for(let i=0,n=1;n;i++){n=0;for(const k of KS)if(S[k][i]){n++;dazu(S[k][i].s,"spruch")}}
["Welcher Ort ist hier zu sehen?","Was ist das?","Was ist hier zu sehen?","Zu welchem Land gehört diese Flagge?","Welches Land hat diesen Umriss?","Wer hat das gemalt oder gezeichnet?","Welcher Vogel ist das?","Welches Tier ist das?","Wer ist das?","Was ist das, ganz nah dran?","Welcher Film ist das?","Welche Redensart ist das?","Welches Märchen ist das?","Welche Stadt ist das?","Welcher Beruf ist das?"].forEach(t=>dazu(t,"frage"));
const Q={};let roh="";for(const f of ["fragen1.js","fragen2.js","fragen3.js","fragen4.js","schwarz.js"])roh+=fs.readFileSync(f,"utf8").replace(/fragen\(`/g,"\n").replace(/`\);?/g,"\n");
roh.split("\n").forEach(z=>{const m=/^([a-zA-Z])\d\|([^|]+)\|/.exec(z);if(m)(Q[m[1]]=Q[m[1]]||[]).push(m[2])});
const P=n=>vm.runInContext(n,c),SP=P("SPIELE");dazu("Was nimmt die Mehrheit hier?","frage");for(const k in SP)dazu(SP[k].h,"frage");P("MEMEAUF").forEach(t=>dazu(t,"frage"));
Q["#w"]=P("WERVON").map(t=>"Wer von euch "+t+"?");Q["#b"]=P("BOESE").map(t=>"Wer von euch "+t+"?");
Q["#s"]=vm.runInContext("SCHAETZ",c).map(x=>x.q);Q["#r"]=vm.runInContext("REIHE",c).map(x=>x.q);
for(let i=0,n=1;n;i++){n=0;for(const k in Q)if(Q[k][i]){n++;dazu(Q[k][i],"frage")}}
process.stdout.write(JSON.stringify(aus));
