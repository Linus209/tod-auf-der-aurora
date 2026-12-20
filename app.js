(function(){
"use strict";
var KEY="aurora_v1";
var S=load();
function load(){try{return Object.assign({seen:{},notes:"",en:{},stars:{},guess:{},done:null},JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){return {seen:{},notes:"",en:{},stars:{},guess:{},done:null}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function $(s,r){return (r||document).querySelector(s)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

var EV=[
["B01","Fundort-Bericht Bordpolizei","Polizeibericht","d"],
["B02","Obduktionsbericht","Gerichtsmedizin","d"],
["B03","Zutrittsprotokoll Kartenleser","Formular / Tabelle","d"],
["B04","Brücken-Logbuch Nachtwache","Logbuch, handschriftlich","d"],
["B05","Wartungsbuch Stabilisatoren","Wartungsbuch","d"],
["B06","Dienstplan und Schichtbuch Maschine","Formular / Handschrift","d"],
["B07","Funkprotokoll Brücke","Schreibmaschine","d"],
["B08","Kassenbon Bar Nr. 4471","Kassenbon","d"],
["B09","Inventarprotokoll Krankenstation","Formular","d"],
["B10","Notizzettel und Kalender Hellwig","Handschrift","d"],
["B11","Chatverlauf Felix und Nora","Chat-Ausdruck","d"],
["B12","Bordzeitung „Aurora Tageblatt“","Zeitung","d"],
["B13","Foto: Suite 7001 am Fundort","Tatortfoto","f"],
["B14","Foto: Nordlicht, Deck 7, 02:12","Handyfoto","f"],
["A01","Mailbox Hellwig an Svenja","Audio","a"],
["A02","Bordtelefon Hellwig an Brücke","Audio","a"],
["A03","Bordtelefon Brecht und Brandt","Audio","a"],
["A04","Vernehmung Kapitän Brandt","Audio","a"],
["A05","Diktat Dr. Lindqvist","Audio","a"],
["A06","Sprachnachricht Felix an Nora","Audio","a"],
["D01","Instagram: leonora.voss.writes","Digitale Spur","x"],
["D02","Live-Story: svenja.sails","Digitale Spur","x"],
["D03","Hellwig Lines: Pressebereich","Digitale Spur","x"],
["D04","Laptop V. Hellwig","Digitale Spur · passwortgeschützt","x"]
];
var AUDIO={A01:"A01_Mailbox_Hellwig",A02:"A02_Bordtelefon_Hellwig_Bruecke",A03:"A03_Bordtelefon_Brecht_Brandt",A04:"A04_Vernehmung_Brandt",A05:"A05_Diktat_Lindqvist",A06:"A06_Sprachnachricht_Felix"};
var DIG={D01:"D01_Instagram_Leonora",D02:"D02_Story_Svenja",D03:"D03_Hellwig_Lines_Presse",D04:"D04_Laptop_Hellwig"};
var CAT={a:"Alle",d:"Dokumente",f:"Fotos",au:"Audio",x:"Digital"};
var PERSONS=[
["hellwig","Viktor Hellwig","Reeder der Hellwig Lines, 63. Das Opfer."],
["brandt","Jonas Brandt","Kapitän der Aurora Borealis, 57."],
["svenja","Svenja Hellwig","Tochter des Reeders, 29, Influencerin."],
["felix","Felix Auer","Barkeeper, 34."],
["leonora","Leonora Voss","Passagierin und Autorin, 52."],
["mara","Dr. Mara Lindqvist","Schiffsärztin, 41."],
["brecht","Anton Brecht","Chefingenieur, 55."],
["nilsson","Erik Nilsson","Zweiter Offizier, 31."],
["pettersen","Lars Pettersen","Erster Offizier, 38."],
["reyes","Carla Reyes","Hotelmanagerin, 45."],
["kessler","Urs Kessler","Kriminalhauptkommissar, leitet die Ermittlung. Das sind Sie."]
];
var SUSP=["Svenja Hellwig","Felix Auer","Leonora Voss","Dr. Mara Lindqvist","Anton Brecht","Erik Nilsson","Lars Pettersen","Carla Reyes","Kapitän Jonas Brandt"];
var view="start",filter="a";

function ini(n){var p=n.split(" ");return (p[0][0]+(p[p.length-1][0]||"")).toUpperCase()}

/* ---------- Views ---------- */
function vStart(){
var h='<div class="hero"><h1>Tod auf der Aurora</h1></div>';
h+='<span class="stamp">STRENG VERTRAULICH</span>';
h+='<div class="paper"><p><b>Tromsø, Mittwoch, 18. März 2026</b></p>'+
'<p>Die MS Aurora Borealis, ein Kreuzfahrtschiff der Hellwig Lines, liegt seit dem Morgen im Hafen von Tromsø. Auf der Nordlichtfahrt ab Hamburg ist in der Nacht zum Dienstag, dem 17. März, der Eigner und Reeder Viktor Hellwig ums Leben gekommen.</p>'+
'<p>Der Steward Tomas Vidal fand ihn um 06:40 Uhr tot in Suite 7001 auf Deck 7. Die Tür war von innen verschlossen. Es gibt keine Aufbruchspuren. Auf dem Tisch standen eine Whiskyflasche und ein Glas.</p>'+
'<p>Sie sind Kriminalhauptkommissar Urs Kessler und übernehmen den Fall für das Seegericht. Alle Beteiligten sind noch an Bord. Die Beweise liegen vor Ihnen.</p>'+
'<p><b>Ihre Aufgabe:</b> Finden Sie heraus, wer Viktor Hellwig getötet hat, womit, wo, wann und warum. Prüfen Sie jedes Dokument, hören Sie die Aufnahmen an, und glauben Sie nicht jedem Wort.</p></div>';
h+='<button class="btn" data-go="beweise">Ermittlung beginnen</button>';
h+='<h2>Spielhinweise</h2><div class="card"><p>• 24 Beweisstücke: <b>B</b> = Dokumente und Fotos, <b>A</b> = Audio, <b>D</b> = digitale Spuren.</p><p>• Kopfhörer sind empfehlenswert. Bei Audio gibt es auf Wunsch eine Abschrift.</p><p>• Ein digitaler Beweis ist passwortgeschützt. Das Passwort finden Sie in den Beweisen.</p><p>• Notizen speichern sich automatisch auf Ihrem Gerät.</p><p>• Rechnen Sie mit etwa 3 bis 4 Stunden. Eine Lösung geben Sie unter „Lösung“ ab. Erst danach sehen Sie die Auflösung.</p></div>';
h+='<h2>Beteiligte Personen</h2><div class="persons">';
PERSONS.forEach(function(p){h+='<div class="person"><div class="av">'+ini(p[1])+'</div><div><b>'+p[1]+'</b><small>'+p[2]+'</small></div></div>'});
h+='</div><p class="hint">Die Seite funktioniert als Spiel für eine Person oder eine Gruppe.</p>';
return h}

function vBeweise(){
var n=Object.keys(S.seen).length;
var h='<h2>Beweisübersicht</h2><p class="hint">'+n+' von '+EV.length+' Beweisen angesehen</p>';
h+='<div class="filters">';
[["a","Alle"],["d","Dokumente"],["f","Fotos"],["au","Audio"],["x","Digital"]].forEach(function(f){h+='<button data-f="'+f[0]+'"'+(filter===f[0]?' class="on"':'')+'>'+f[1]+'</button>'});
h+='</div><div class="grid">';
EV.forEach(function(e){
var t=e[3];var show=filter==="a"||(filter==="au"&&t==="a")||(filter==="x"&&t==="x")||(filter==="d"&&t==="d")||(filter==="f"&&t==="f");
if(!show)return;
var th="",st="";
if(t==="d"||t==="f"){st=' style="background-image:url(img_'+e[0]+'_t.jpg)"'}
else if(t==="a"){th="🎧"}else{th=e[0]==="D04"?"🔒":"💻"}
h+='<button class="ev'+(S.seen[e[0]]?' seen':'')+'" data-ev="'+e[0]+'"><div class="th"'+st+'>'+th+'</div><div class="nr">'+e[0]+'</div><div class="ti">'+esc(e[1])+'</div>'+(S.en[e[0]]?'<span class="nt">📝</span>':'')+(S.stars[e[0]]?'<span class="badge">⭐</span>':'')+'</button>';
});
return h+'</div>'}

function vNotizen(){
var h='<h2>Notizbuch</h2><p class="hint">Hier sammeln Sie Ihre Erkenntnisse. Alles wird automatisch gespeichert.</p><textarea id="notes" placeholder="Zeitleiste, Verdachtsmomente, Widersprüche …">'+esc(S.notes)+'</textarea>';
var ks=Object.keys(S.en).filter(function(k){return S.en[k]});
if(ks.length){h+='<h3>Notizen zu Beweisen</h3>';ks.sort().forEach(function(k){h+='<div class="card"><b>'+k+'</b> <button class="btn small sec" data-ev="'+k+'">öffnen</button><br>'+esc(S.en[k]).replace(/\n/g,"<br>")+'</div>'})}
var st=Object.keys(S.stars).filter(function(k){return S.stars[k]});
if(st.length)h+='<h3>⭐ Wichtig markiert</h3><p>'+st.sort().join(", ")+'</p>';
return h}

function vLoesung(){
if(S.done&&window.LOESUNG)return vAuswertung();
if(S.done&&!window.LOESUNG){return '<h2>Lösung</h2><p>Lade Auswertung …</p>'}
var g=S.guess;
function grp(id,title,opts){var h='<h3>'+title+'</h3><div class="opts">';opts.forEach(function(o){h+='<label class="'+(g[id]===o?'sel':'')+'"><input type="radio" name="'+id+'" value="'+esc(o)+'"'+(g[id]===o?' checked':'')+'><span>'+esc(o)+'</span></label>'});return h+'</div>'}
var h='<h2>Lösung abgeben</h2><p class="hint">Sie haben genau eine Abgabe. Erst danach erscheint die Auflösung.</p>';
h+=grp("wer","Wer ist der Täter?",SUSP);
h+=grp("wie","Womit wurde getötet?",["Digitoxin im Whisky","Digitoxin im Abendessen der Gala","Insulin-Überdosis per Spritze","Erwürgen im Schlaf","Kohlenmonoxid in der Kabinenlüftung"]);
h+=grp("wo","Wo wurde die Tat begangen?",["Suite 7001, Deck 7","Krankenstation, Deck 3","Brücke, Deck 11","Sky Lounge, Deck 12","Gala-Saal"]);
h+=grp("wann","Wann kam das Gift in die Flasche?",["Montag gegen 18:00 Uhr","Montag gegen 23:40 Uhr","Dienstag zwischen 02:14 und 02:29 Uhr","Dienstag um 01:50 Uhr (Lieferung der Flasche)","Dienstag gegen 06:40 Uhr"]);
h+=grp("warum","Was war das Motiv?",["Hellwig wollte die Täterin / den Täter enterben","Spielschulden und Angst, entlarvt zu werden","Hellwig hatte eine gefälschte Wartungsbuch-Eintragung entdeckt und drohte mit Anzeige und Entlassung","Der Hotelbetrieb sollte ausgelagert werden, die Stelle fiel weg","Persönlicher Streit mit einer Passagierin"]);
h+='<h3>Schlüsselbeweise (genau 6 wählen)</h3><p class="hint">Welche Beweise tragen Ihre Lösung?</p><div class="opts">';
EV.forEach(function(e){var on=(g.bew||[]).indexOf(e[0])>=0;h+='<label class="'+(on?'sel':'')+'"><input type="checkbox" name="bew" value="'+e[0]+'"'+(on?' checked':'')+'><span><b>'+e[0]+'</b> '+esc(e[1])+'</span></label>'});
h+='</div><p id="lmsg" class="bad"></p><button class="btn" id="abgabe">Lösung endgültig abgeben</button>';
return h}

function vAuswertung(){
var L=window.LOESUNG,d=S.done,h='<h2>Auswertung</h2>';
h+='<p class="score">'+d.punkte+' / 100</p><p style="text-align:center;font-size:20px;margin:0 0 12px"><b>'+d.rang+'</b></p>';
h+='<div class="card">';
[["Täter",d.r.wer,35,S.guess.wer,L.wer],["Tatmittel",d.r.wie,15,S.guess.wie,L.wie],["Tatort",d.r.wo,10,S.guess.wo,L.wo],["Zeitpunkt",d.r.wann,10,S.guess.wann,L.wann],["Motiv",d.r.warum,15,S.guess.warum,L.warum]].forEach(function(r){
h+='<div class="res"><span>'+r[0]+'<br><small class="hint">Ihre Wahl: '+esc(r[3]||"–")+'</small>'+(r[1]?'':'<br><small class="ok">Richtig: '+esc(r[4])+'</small>')+'</span><b class="'+(r[1]?'ok':'bad')+'">'+(r[1]?r[2]:0)+'/'+r[2]+'</b></div>'});
h+='<div class="res"><span>Schlüsselbeweise<br><small class="hint">Richtig: '+d.bc+' · Falsch: '+d.bw+'<br>Gesuchte Beweise: '+L.bew.join(", ")+'</small></span><b>'+d.bp+'/15</b></div></div>';
h+='<h2>Die Wahrheit</h2><div class="paper">'+L.antwort+'</div>';
h+='<h2>Lösungsweg</h2>';L.weg.forEach(function(s){h+='<div class="step">'+s+'</div>'});
h+='<h2>Falsche Fährten</h2>';L.fahrten.forEach(function(f){h+='<div class="card"><b>'+f[0]+'</b> <span class="hint">('+f[1]+')</span><br>'+f[2]+'</div>'});
h+='<h2>Zeitleiste</h2><table><tr><th>Zeit</th><th>Ereignis</th></tr>';L.zeit.forEach(function(z){h+='<tr><td>'+z[0]+'</td><td><b>'+z[1]+'</b>: '+z[2]+'</td></tr>'});h+='</table>';
h+='<button class="btn sec" id="neu">Spiel zurücksetzen und neu beginnen</button>';
return h}

/* ---------- Render ---------- */
function render(){
var m=$("#app"),h;
if(view==="start")h=vStart();else if(view==="beweise")h=vBeweise();else if(view==="notizen")h=vNotizen();else h=vLoesung();
m.innerHTML=h;
document.querySelectorAll("#tabs button").forEach(function(b){b.classList.toggle("on",b.dataset.v===view)});
wire();
if(view==="loesung"&&S.done&&!window.LOESUNG)loadSol(function(){render()});
}
function go(v){view=v;render();window.scrollTo(0,0)}
function wire(){
document.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){go(b.dataset.go)}});
document.querySelectorAll("[data-f]").forEach(function(b){b.onclick=function(){filter=b.dataset.f;var y=window.scrollY;render();window.scrollTo(0,y)}});
document.querySelectorAll("[data-ev]").forEach(function(b){b.onclick=function(){openEv(b.dataset.ev)}});
var n=$("#notes");if(n)n.oninput=function(){S.notes=n.value;save()};
if(view==="loesung"&&!S.done){
 document.querySelectorAll(".opts input").forEach(function(i){i.onchange=function(){
  if(i.type==="radio"){S.guess[i.name]=i.value}
  else{var a=[];document.querySelectorAll('input[name="bew"]:checked').forEach(function(c){a.push(c.value)});S.guess.bew=a}
  save();document.querySelectorAll(".opts label").forEach(function(l){l.classList.toggle("sel",l.querySelector("input").checked)})}});
 var a=$("#abgabe");if(a)a.onclick=submit;
}
var nw=$("#neu");if(nw)nw.onclick=function(){if(confirm("Alles zurücksetzen (Notizen, Auswertung)?")){S={seen:{},notes:"",en:{},stars:{},guess:{},done:null};save();go("start")}};
}

/* ---------- Overlay ---------- */
var ovEl=$("#overlay");
function closeOv(){ovEl.hidden=true;$("#ov-body").innerHTML="";var au=ovEl.querySelector("audio");if(au)au.pause();document.body.style.overflow="";if(view==="beweise"||view==="notizen")render()}
$("#ov-close").onclick=closeOv;
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!ovEl.hidden)closeOv()});
function openEv(id){
var e=EV.filter(function(x){return x[0]===id})[0];if(!e)return;
S.seen[id]=1;save();
$("#ov-title").textContent=id+" · "+e[1];
var tools=$("#ov-tools"),body=$("#ov-body");tools.innerHTML="";body.innerHTML="";
var star=document.createElement("button");star.textContent=S.stars[id]?"⭐ wichtig":"☆ markieren";
star.onclick=function(){S.stars[id]=!S.stars[id];save();star.textContent=S.stars[id]?"⭐ wichtig":"☆ markieren"};tools.appendChild(star);
var nb=document.createElement("button");nb.textContent="📝 Notiz";tools.appendChild(nb);
var t=e[3];
function noteBox(host){var w=document.createElement("div");w.className="ov-pad";w.innerHTML='<h3>Notiz zu '+id+'</h3><textarea id="en" placeholder="Ihre Gedanken zu diesem Beweis …">'+esc(S.en[id]||"")+'</textarea>';host.appendChild(w);w.querySelector("textarea").oninput=function(ev){S.en[id]=ev.target.value;save()}}
if(t==="d"||t==="f"){
 var zoom=1,img=document.createElement("img");img.className="doc";img.src="img_"+id+".jpg";img.alt=e[1];
 var zin=document.createElement("button");zin.textContent="＋";var zout=document.createElement("button");zout.textContent="－";
 zin.onclick=function(){zoom=Math.min(3,zoom+.5);img.style.width=zoom*100+"%"};zout.onclick=function(){zoom=Math.max(1,zoom-.5);img.style.width=zoom*100+"%"};
 tools.appendChild(zout);tools.appendChild(zin);body.appendChild(img);
 var nbox=document.createElement("div");nbox.hidden=true;noteBox(nbox);body.appendChild(nbox);
 nb.onclick=function(){nbox.hidden=!nbox.hidden;if(!nbox.hidden)nbox.scrollIntoView()};
}else if(t==="a"){
 var f=AUDIO[id];var w=document.createElement("div");w.className="ov-pad";
 w.innerHTML='<h3>'+esc(e[1])+'</h3><audio controls preload="auto" src="audio_'+f+'.mp3"></audio><button class="btn sec small" id="abs">Abschrift anzeigen</button><div id="abst"></div>';
 body.appendChild(w);
 w.querySelector("#abs").onclick=function(){var el=w.querySelector("#abst");if(el.innerHTML){el.innerHTML="";this.textContent="Abschrift anzeigen";return}this.textContent="Abschrift verbergen";el.innerHTML='<div class="tr">Lade …</div>';
  fetch("audio_"+f+"_abschrift.txt").then(function(r){return r.text()}).then(function(x){el.innerHTML='<div class="tr">'+esc(x)+'</div>'}).catch(function(){el.innerHTML='<div class="tr">Abschrift nicht verfügbar.</div>'})};
 var nbox2=document.createElement("div");nbox2.hidden=true;noteBox(nbox2);body.appendChild(nbox2);nb.onclick=function(){nbox2.hidden=!nbox2.hidden};
}else{
 var fr=document.createElement("iframe");fr.src="digital_"+DIG[id]+".html";fr.title=e[1];body.appendChild(fr);
 body.style.display="flex";body.style.flexDirection="column";
 var nbox3=document.createElement("div");nbox3.hidden=true;noteBox(nbox3);body.appendChild(nbox3);
 nb.onclick=function(){nbox3.hidden=!nbox3.hidden;fr.style.height=nbox3.hidden?"100%":"60%"};
 fr.style.flex="1";
}
if(t!=="x")body.style.display="";
ovEl.hidden=false;document.body.style.overflow="hidden";body.scrollTop=0;
}

/* ---------- Abgabe ---------- */
function loadSol(cb){if(window.LOESUNG)return cb();var s=document.createElement("script");s.src="loesung.js";s.onload=cb;s.onerror=function(){alert("Auswertung konnte nicht geladen werden. Bitte Verbindung prüfen.")};document.head.appendChild(s)}
function submit(){
var g=S.guess,msg=$("#lmsg");
var miss=[];["wer","wie","wo","wann","warum"].forEach(function(k){if(!g[k])miss.push(k)});
if(miss.length){msg.textContent="Bitte beantworten Sie alle fünf Fragen.";return}
if(!g.bew||g.bew.length!==6){msg.textContent="Bitte wählen Sie genau 6 Schlüsselbeweise (aktuell "+((g.bew||[]).length)+").";return}
if(!confirm("Lösung endgültig abgeben?"))return;
loadSol(function(){
 var L=window.LOESUNG,r={wer:g.wer===L.wer,wie:g.wie===L.wie,wo:g.wo===L.wo,wann:g.wann===L.wann,warum:g.warum===L.warum};
 var p=(r.wer?35:0)+(r.wie?15:0)+(r.wo?10:0)+(r.wann?10:0)+(r.warum?15:0);
 var bc=g.bew.filter(function(x){return L.bew.indexOf(x)>=0}).length,bw=6-bc;
 var bp=Math.max(0,Math.round((bc-bw*0.5)/6*15));p+=bp;
 var rang=p>=90?"Meisterdetektiv":p>=70?"Scharfsinniger Ermittler":p>=50?"Solider Kommissar":r.wer?"Richtiger Täter, lückenhafte Beweise":"Der Fall bleibt ungelöst";
 S.done={punkte:p,rang:rang,r:r,bc:bc,bw:bw,bp:bp};save();render();window.scrollTo(0,0)});
}

$("#tabs").onclick=function(e){var b=e.target.closest("button");if(b)go(b.dataset.v)};
render();
})();
