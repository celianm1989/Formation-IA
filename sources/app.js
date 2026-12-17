{
const $=s=>document.querySelector(s), app=$('#app');
const KEY='formation-ia-v1', PASS=80;
const units=m=>[...m.lecons.map((_,i)=>`${m.id}-${i+1}`),`${m.id}-memo`];
const ALL=M.flatMap(units);
let S={done:{},last:'',cert:null};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)S={...S,...s}}catch(e){}
let ref=null,saving=false,again=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}push()};
async function push(){if(!ref)return;if(saving){again=true;return}saving=true;try{await ref.set(JSON.parse(JSON.stringify(S)));$('#sync').textContent='Progression des cours enregistrée sur votre compte'}catch(e){$('#sync').textContent='Progression des cours enregistrée sur cet appareil'}saving=false;if(again){again=false;push()}}
const pct=m=>{const u=units(m);return Math.round(u.filter(x=>S.done[x]).length/u.length*100)};
const total=()=>Math.round(ALL.filter(x=>S.done[x]).length/ALL.length*100);
const allDone=()=>ALL.every(x=>S.done[x]);
const nextUnit=()=>ALL.find(x=>!S.done[x])||ALL[0];

function home(){
const t=total(),start=S.last||nextUnit(),p=Practice.progress(),n=p.filter(Boolean).length;
const links=['prompt','tests','skill'],next=links[p.findIndex(x=>!x)]||'skill';
app.innerHTML=`<section class="hero"><div class="wrap"><div><p class="hero-kicker">APPRENDRE EN CONSTRUISANT · EN FRANÇAIS</p><h1>De zéro à concepteur d’agents IA</h1><p>Concevez des prompts fiables, créez des skills réutilisables et apprenez à construire des agents utiles. Une méthode concrète, du besoin au résultat.</p><div class="cta"><a class="btn p" href="#atelier-${next}">${n?'Reprendre mon projet':'Commencer mon premier projet'} →</a><a class="btn" href="#cours">Explorer les cours</a></div><p class="hero-note">Accessible sans savoir programmer · À votre rythme</p></div>
<div class="hero-project"><span class="work-badge">PREMIER PROJET DISPONIBLE</span><h2>Du prompt à votre première skill.</h2><p>Transformez un compte rendu de réunion en une méthode de travail réutilisable.</p><ol class="route">${Practice.steps.map((s,i)=>`<li class="${p[i]?'ok':''}"><a href="#atelier-${links[i]}"><span class="n">${p[i]?'✓':i+1}</span><span>${s}<br><small>${p[i]?'Pratiqué · autoévaluation':['Définir le besoin et écrire deux versions','Comparer les réponses sur des cas concrets','Exporter et essayer votre SKILL.md'][i]}</small></span></a></li>`).join('')}</ol><div class="stat"><span>${n}/3 étapes pratiquées · autoévaluation</span><div class="prog" role="progressbar" aria-label="Étapes pratiquées du premier projet" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="3"><i style="width:${n/3*100}%"></i></div></div></div></div></section>
<section class="sec"><div class="wrap"><p class="work-eyebrow">UNE MÉTHODE, UN LIVRABLE</p><h2>Vous apprenez. Vous essayez. Vous améliorez.</h2><p class="lead">Un exemple expliqué, un atelier modifiable et des critères concrets pour progresser.</p><div class="grid"><article class="mc"><span class="k">01 · Concevoir</span><h3>Un prompt qui donne un cap</h3><p>Précisez la tâche, les contraintes et le format attendu. Gardez une première version pour mesurer vos progrès.</p><a href="#atelier-prompt">Écrire mon prompt →</a></article><article class="mc"><span class="k">02 · Vérifier</span><h3>Des résultats que vous pouvez juger</h3><p>Essayez les deux versions dans votre assistant habituel, collez leurs réponses et comparez-les sur la même grille.</p><a href="#atelier-tests">Ouvrir le carnet de tests →</a></article><article class="mc"><span class="k">03 · Réutiliser</span><h3>Une première skill à emporter</h3><p>Définissez son périmètre, téléchargez SKILL.md et son dossier de tests, puis essayez-la dans un outil compatible.</p><a href="#atelier-skill">Construire ma skill →</a></article></div></div></section>
<section class="sec how"><div class="wrap"><h2>De la lecture à la pratique</h2><p class="lead">Votre atelier s’enregistre dans ce navigateur et s’exporte en fichier. Les essais se font dans votre assistant : aucun appel de modèle n’est effectué par ce site.</p><ul><li><b>Comprendre</b>Des leçons courtes, des analogies et un glossaire pour les notions nouvelles.</li><li><b>Construire</b>Un brief, deux prompts et une skill que vous pouvez réellement modifier.</li><li><b>Tester</b>Des cas courants, des informations manquantes et une validation finale.</li><li><b>Garder une preuve</b>Un dossier de travail exportable, avec vos réponses et vos autoévaluations.</li></ul></div></section>
<section class="sec" id="course-library"><div class="wrap"><p class="work-eyebrow">POUR COMPRENDRE ET APPROFONDIR</p><h2>Votre bibliothèque de cours</h2><p class="lead">Les ${M.length} modules de référence restent disponibles. La progression ci-dessous suit les leçons consultées, indépendamment de votre projet pratique.</p><div class="work-course-progress"><span>${t} % des leçons consultées</span><a class="btn" href="#${start}">${t?'Reprendre les cours':'Découvrir les bases'}</a><a href="#certification">QCM de connaissances${S.cert?.passed?` · ${S.cert.best} %`:''}</a></div><div class="grid">${M.map((m,i)=>`<a class="mc" href="#${m.id}-1"><span class="k">Module ${i+1} · ${m.lecons.length} leçons · ${pct(m)} % consulté</span><h3>${m.titre}</h3><p>${m.intro}</p><div class="prog"><i style="width:${pct(m)}%"></i></div></a>`).join('')}</div></div></section>
<section class="sec how"><div class="wrap"><h2>La suite du parcours</h2><p class="lead">Les prochains ateliers pratiques porteront sur les connaissances documentaires, les connecteurs et la création d’un agent métier. Ils ne sont pas encore disponibles ; les cours correspondants sont déjà accessibles dans la bibliothèque.</p><a class="btn" href="#m6-1">Comprendre les agents et les outils →</a></div></section>
<footer><div class="wrap">Formation IA · Prompts, skills et agents · <a href="https://agentskills.io/home" target="_blank" rel="noopener noreferrer">Découvrir le format Agent Skills</a></div></footer>`;
}

function lesson(mid,k){
const mi=M.findIndex(m=>m.id===mid),m=M[mi];if(!m)return home();
const u=units(m),id=`${mid}-${k}`,pos=u.indexOf(id);if(pos<0)return home();
const memo=k==='memo',L=memo?null:m.lecons[+k-1];
const prev=pos>0?u[pos-1]:(mi>0?units(M[mi-1]).slice(-1)[0]:null);
const next=pos<u.length-1?u[pos+1]:(mi<M.length-1?`${M[mi+1].id}-1`:'certification');
S.last=id;save();
const body=memo?`<p class="intro">Les notions essentielles du module, en une page.</p><div class="scroll"><table class="memo stack"><thead><tr><th>Notion</th><th>En une phrase</th></tr></thead><tbody>${m.memo.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>`:(k==1?`<p class="intro">${m.intro}</p>`:'')+L.b;
app.innerHTML=`<div class="wrap lay"><aside class="side"><span class="k">Module ${mi+1} sur ${M.length}</span><h2>${m.titre}</h2><ol>${u.map((x,i)=>`<li class="${S.done[x]?'done':''}"><a href="#${x}" ${x===id?'aria-current="page"':''}><span class="d">${S.done[x]?'✓':(i<m.lecons.length?i+1:'A')}</span><span>${i<m.lecons.length?m.lecons[i].t:'Aide-mémoire'}</span></a></li>`).join('')}</ol></aside>
<article class="les"><span class="k">${memo?'Aide-mémoire':`Leçon ${k} sur ${m.lecons.length}`}</span><h1>${memo?`Aide-mémoire : ${m.court}`:L.t}</h1>${body}
<div class="nav2">${prev?`<a class="btn" href="#${prev}">← Précédent</a>`:'<span></span>'}<button class="btn p" id="nx">${memo?(next==='certification'?'Terminer et passer le QCM →':'Terminer le module →'):'Marquer comme consulté et continuer →'}</button></div></article></div>`;
$('#nx').onclick=()=>{S.done[id]=true;save();location.hash=next};
}

function gloss(){
const items=M.flatMap((m,i)=>m.memo.map(([a,b])=>({a,b,m,i}))).sort((x,y)=>x.a.localeCompare(y.a,'fr'));
app.innerHTML=`<section class="sec"><div class="wrap"><h2>Glossaire</h2><p class="lead">Les ${items.length} notions de la formation, de A à Z.</p><label for="gq" class="note">Rechercher une notion</label><input id="gq" class="srch" type="search" placeholder="Ex. token, RAG, garde-fou"><div class="scroll"><table class="stack" id="gt"><thead><tr><th>Notion</th><th>Définition</th></tr></thead><tbody>${items.map(x=>`<tr><td>${x.a}<a class="tag" href="#${x.m.id}-memo">Module ${x.i+1}</a></td><td>${x.b}</td></tr>`).join('')}</tbody></table></div></div></section>`;
const rows=[...document.querySelectorAll('#gt tbody tr')],n=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
$('#gq').oninput=e=>{const q=n(e.target.value);rows.forEach(r=>r.hidden=q&&!n(r.textContent).includes(q))};
}

let quiz=null;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function cert(){
if(!allDone()){const left=M.filter(m=>pct(m)<100);
app.innerHTML=`<section class="sec"><div class="wrap"><h2>QCM de connaissances</h2><p class="lead">${Q.length} questions sur les cours de référence. Ce QCM ne valide pas la pratique des skills ou des agents. Réussite à partir de ${PASS} %. Chaque réponse est corrigée et expliquée.</p><div class="lock"><p><b>Le QCM s'ouvre une fois tous les modules terminés.</b> Il vous reste :</p><ul>${left.map(m=>`<li><a href="#${units(m).find(x=>!S.done[x])}">${m.titre}</a> (${pct(m)} %)</li>`).join('')}</ul></div>${S.cert?.passed?certView():''}</div></section>`;wireDl();return}
if(!quiz)quiz={ord:shuffle(Q.map((_,i)=>i)).map(i=>({i,o:shuffle(Q[i].o.map((_,j)=>j))})),ans:{},done:false};
const r=quiz.done?score():null;
app.innerHTML=`<section class="sec"><div class="wrap"><h2>QCM de connaissances</h2><p class="lead">${Q.length} questions sur les ${M.length} modules de référence. Ce QCM est distinct du parcours pratique. Réussite à partir de ${PASS} %. Prenez votre temps : vous pouvez repasser le test autant que nécessaire.</p>
${S.cert?.passed&&!quiz.done?certView():''}
${r!==null?`<div class="res ${r>=PASS?'pass':'fail'}"><div class="h">${r} %</div><p>${r>=PASS?'Vous avez réussi le QCM de connaissances des cours de référence.':`Il faut ${PASS} % pour obtenir la certification. Relisez les explications ci-dessous, puis réessayez.`}</p><button class="btn" id="redo">Repasser le test</button></div>${S.cert?.passed?certView():''}`:''}
<div class="field"><label for="cn"><b>Votre nom</b> (affiché sur l’attestation)</label><input id="cn" autocomplete="name" value="${esc(S.cert?.name||'')}" ${quiz.done?'disabled':''}></div>
<form class="qz" id="qz">${quiz.ord.map(({i,o},n)=>{const q=Q[i],a=quiz.ans[i];return `<fieldset class="qq"><legend>${esc(q.q)} <span class="note">· Module ${M.findIndex(m=>m.id===q.m)+1}</span></legend>${o.map(j=>`<label class="${quiz.done?(j===q.a?'ok':(a===j?'ko':'')):''}"><input type="radio" name="q${i}" value="${j}" ${a===j?'checked':''} ${quiz.done?'disabled':''}><span>${esc(q.o[j])}</span></label>`).join('')}${quiz.done?`<p class="xp"><b>${a===q.a?'Bonne réponse.':'Réponse attendue : '+esc(q.o[q.a])+'.'}</b> ${esc(q.x)}</p>`:''}</fieldset>`}).join('')}
${quiz.done?'':`<p id="qe" class="err" hidden></p><button class="btn p" type="submit" style="justify-self:start;background:var(--g);border-color:var(--g);color:var(--on)">Valider mes réponses</button>`}</form></div></section>`;
const f=$('#qz');f.onchange=e=>{if(e.target.name)quiz.ans[+e.target.name.slice(1)]=+e.target.value;hot()};
$('#cn').oninput=e=>{S.cert={...(S.cert||{}),name:e.target.value.trim()};save()};
f.onsubmit=e=>{e.preventDefault();const miss=Q.length-Object.keys(quiz.ans).length;if(miss){const p=$('#qe');p.hidden=false;p.textContent=`Il reste ${miss} question${miss>1?'s':''} sans réponse.`;return}
quiz.done=true;const s=score(),c=S.cert||{};S.cert={...c,best:Math.max(c.best||0,s),passed:c.passed||s>=PASS};if(s>=PASS&&!c.passed){S.cert.date=new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});S.cert.code=Math.random().toString(36).slice(2,8).toUpperCase()}save();hot();cert();scrollTo(0,0)};
$('#redo')&&($('#redo').onclick=()=>{quiz=null;hot();cert();scrollTo(0,0)});
wireDl();
}
const score=()=>Math.round(Q.filter((q,i)=>quiz.ans[i]===q.a).length/Q.length*100);
function certSvg(){const c=S.cert,nm=esc(c.name||'Participant(e)');return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 640"><rect width="1000" height="640" fill="#ffffff"/><rect x="0" y="0" width="1000" height="150" fill="#00a862"/><text x="60" y="95" font-family="Space Grotesk,Arial,sans-serif" font-size="44" font-weight="700" fill="#ffffff">Attestation de connaissances</text><text x="60" y="230" font-family="Inter,Arial,sans-serif" font-size="22" fill="#4b5058">Cette attestation indique que</text><text x="60" y="300" font-family="Space Grotesk,Arial,sans-serif" font-size="52" font-weight="700" fill="#0b0b10">${nm}</text><text x="60" y="370" font-family="Inter,Arial,sans-serif" font-size="22" fill="#0b0b10">a suivi les ${M.length} modules de la formation</text><text x="60" y="410" font-family="Space Grotesk,Arial,sans-serif" font-size="28" font-weight="700" fill="#007a47">« Fondamentaux de l’IA générative »</text><text x="60" y="450" font-family="Inter,Arial,sans-serif" font-size="22" fill="#0b0b10">et réussi l'évaluation finale avec un score de ${c.best} %.</text><line x1="60" y1="530" x2="940" y2="530" stroke="#d9e3dd" stroke-width="2"/><text x="60" y="575" font-family="Inter,Arial,sans-serif" font-size="18" fill="#4b5058">Délivré le ${esc(c.date||'')}</text><text x="940" y="575" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="18" fill="#4b5058">N° ${esc(c.code||'')}</text></svg>`}
function certView(){return `<div class="certi"><h3 class="h" style="font-size:24px;margin-bottom:12px">Votre attestation</h3>${certSvg()}<p><button class="btn" id="dl" hidden>Télécharger l’attestation (SVG)</button> <span class="note" id="dlm"></span></p></div>`}
function wireDl(){const b=$('#dl');if(!b)return;b.hidden=false;b.textContent='Télécharger l’attestation (SVG)';b.onclick=()=>{try{const u=URL.createObjectURL(new Blob([certSvg()],{type:'image/svg+xml;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='attestation-connaissances-ia.svg';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);$('#dlm').textContent='Téléchargement demandé au navigateur.'}catch(e){$('#dlm').textContent='Téléchargement indisponible.'}}}

function route(){
const h=location.hash.slice(1)||'accueil';
document.querySelectorAll('.top nav a').forEach(a=>{const current=a.dataset.v===(h.startsWith('atelier-')?'atelier':/^m\d/.test(h)||h==='cours'?'accueil':h);if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
const m=h.match(/^(m\d)-(\d+|memo)$/);
if(m)lesson(m[1],m[2]);else if(/^atelier-(prompt|tests|skill)$/.test(h))Practice.render(app,h.slice(8));else if(h==='glossaire')gloss();else if(h==='certification')cert();else home();
if(h==='cours')document.getElementById('course-library')?.scrollIntoView();else scrollTo(0,0);
}
function hot(){}
addEventListener('hashchange',route);
const H=window.claude?.hot;
const start=d=>{if(d?.quiz)quiz=d.quiz;route()};
H?.snapshot?.(()=>({quiz}));
H?.ready?H.ready(start):start(H?.data??{});

(async()=>{try{const db=await window.claude?.use?.('db'),user=await window.claude?.use?.('user');if(!db||!user)return;const id=await user.id();if(!id)return;ref=db.doc('data/users/'+id+'/progress');const snap=await ref.get();if(snap.exists){const r=snap.data()||{};S.done={...(r.done||{}),...S.done};if(r.cert&&(!S.cert||(r.cert.best||0)>(S.cert.best||0)))S.cert={...r.cert,name:S.cert?.name||r.cert.name};if(!S.last)S.last=r.last||''}save();$('#sync').textContent='Progression des cours enregistrée sur votre compte';const h=location.hash.slice(1);if(!h||h==='accueil'||h==='certification')route()}catch(e){}})();
}
