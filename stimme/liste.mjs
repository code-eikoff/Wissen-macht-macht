// Stellt zusammen, was aufgenommen werden soll: [Dateiname, Text mit Regie, Art]. Erst die Sprüche, dann die Fragen quer durch alle Themen.
import fs from "fs";import vm from "vm";
const c={Math,String,Object,Number,JSON,console};c.window=c;vm.createContext(c);
for(const f of ["sprueche.js","quellen.js","fragen1.js","fragen2.js","fragen3.js","zahlen.js"]){try{vm.runInContext(fs.readFileSync(f,"utf8"),c)}catch(e){console.error(f,e.message)}}
const aus=[],da={},dazu=(t,a)=>{const n=vm.runInContext("tonname",c)(t);if(da[n]){if(da[n]!==t)console.error("doppelt:",t);return}da[n]=t;aus.push([n,t,a])};
const S=vm.runInContext("SPRUECHE",c);for(const k in S)S[k].forEach(z=>dazu(z.s,"spruch"));
["Welcher Ort ist hier zu sehen?","Was ist das?","Was ist hier zu sehen?","Zu welchem Land gehört diese Flagge?","Welches Land hat diesen Umriss?","Wer hat das gemalt oder gezeichnet?","Welcher Vogel ist das?","Welches Tier ist das?"].forEach(t=>dazu(t,"frage"));
const Q={};let roh="";for(const f of ["fragen1.js","fragen2.js","fragen3.js"])roh+=fs.readFileSync(f,"utf8").replace(/fragen\(`/g,"\n").replace(/`\);?/g,"\n");
roh.split("\n").forEach(z=>{const m=/^([a-z])\d\|([^|]+)\|/.exec(z);if(m)(Q[m[1]]=Q[m[1]]||[]).push(m[2])});
Q["#s"]=vm.runInContext("SCHAETZ",c).map(x=>x.q);Q["#r"]=vm.runInContext("REIHE",c).map(x=>x.q);
for(let i=0,n=1;n;i++){n=0;for(const k in Q)if(Q[k][i]){n++;dazu(Q[k][i],"frage")}}
process.stdout.write(JSON.stringify(aus));
