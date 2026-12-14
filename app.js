var DEFAULT_KNOWLEDGE=[
{topic:'Petit-déjeuner / Breakfast',keywords:'breakfast, petit déjeuner, petit-dejeuner',fr:"Le petit-déjeuner est servi chaque matin de 7h00 à 10h00.",en:"Breakfast is served every morning from 7:00 to 10:00."},
{topic:'Check-in / Check-out',keywords:'check-in, check in, arrivée, check-out, départ',fr:"L'enregistrement se fait à partir de 15h00. Le départ est avant 11h00.",en:"Check-in is from 15:00. Check-out is before 11:00."},
{topic:'Parking',keywords:'parking, voiture, garer',fr:"Un parking privé est disponible sur place pour 12 € par nuit (sample).",en:"Private parking is available on site for €12 per night (sample)."},
{topic:'Wi-Fi',keywords:'wifi, wi-fi, internet',fr:"Le Wi-Fi est gratuit. Le code est sur la carte du bureau de votre chambre.",en:"Wi-Fi is free. The code is on the card on your room desk."},
{topic:'Restaurant',keywords:'restaurant, dîner, diner, dinner',fr:"Notre restaurant sert le dîner de 19h00 à 22h00, sauf le dimanche.",en:"Our restaurant serves dinner from 19:00 to 22:00, closed on Sundays."},
{topic:'Annulation / Cancellation',keywords:'annuler, annulation, cancel, cancellation',fr:"Annulation gratuite jusqu'à 48 heures avant l'arrivée.",en:"Free cancellation up to 48 hours before arrival."}];
var lang='fr';
var knowledge=JSON.parse(localStorage.getItem('ar-knowledge')||'null')||DEFAULT_KNOWLEDGE;
var convs=JSON.parse(localStorage.getItem('ar-convs')||'[]');
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();}
function match(q){var nq=' '+norm(q)+' ';var best=null,bs=0;knowledge.forEach(function(k){var phrases=k.keywords.split(',').map(norm);var s=0;phrases.forEach(function(p){if(p&&nq.indexOf(p)>=0)s+=3;});if(s>bs){bs=s;best=k;}});return bs>=3?best:null;}
function render(){document.getElementById('knowledge').innerHTML=knowledge.map(function(k){return '<li><strong>'+k.topic+'</strong><br>'+k.fr+'</li>';}).join('');var h=convs.filter(function(c){return c.status==='needs_human';}).length;document.getElementById('stats').textContent='মোট chat '+convs.length+'টি · মানুষের সাহায্য লাগবে '+h+'টি · তথ্য '+knowledge.length+'টি (এই device-এ সংরক্ষিত)';}
function setLang(l){lang=l;document.getElementById('frBtn').className='chip'+(l==='fr'?' on':'');document.getElementById('enBtn').className='chip'+(l==='en'?' on':'');}
document.getElementById('frBtn').onclick=function(){setLang('fr');};
document.getElementById('enBtn').onclick=function(){setLang('en');};
document.getElementById('send').onclick=function(){var q=document.getElementById('q').value.trim();if(!q)return;var m=match(q);var name='Sample Hôtel des Rosiers';var disc=lang==='fr'?"Bonjour 👋 Je suis l'assistant IA de "+name+".":'Hello 👋 I am the AI assistant for '+name+'.';var ans,status;if(m){ans=disc+'\n\n'+(lang==='fr'?m.fr:m.en);status='answered';}else{ans=disc+'\n\n'+(lang==='fr'?"Je n'ai pas d'information fiable sur ce point, je transmets à une personne de l'équipe.":"I do not have reliable information on that, so I am handing this to a team member.");status='needs_human';}convs.unshift({q:q,a:ans,status:status,at:Date.now()});localStorage.setItem('ar-convs',JSON.stringify(convs.slice(0,200)));var el=document.getElementById('answer');el.hidden=false;el.textContent=ans;render();};
document.getElementById('addForm').addEventListener('submit',function(e){e.preventDefault();knowledge.push({topic:document.getElementById('topic').value,keywords:document.getElementById('kw').value,fr:document.getElementById('fr').value,en:document.getElementById('en').value});localStorage.setItem('ar-knowledge',JSON.stringify(knowledge));e.target.reset();render();});
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(){});});}
render();
