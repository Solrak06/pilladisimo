/* Verbos de francés, alemán, italiano y portugués para el asistente: «imparfait de finir», «perfekt de gehen», «passato prossimo de andare», «de qué verbo es fizesse».
   VERBOS.responde(q, n, H) devuelve { h, fuentes } o null. VERBOS.tiempos(lengua, infinitivo) → { tiempo: [seis formas con su pronombre], … }, con el participio en `pp`.
   En cada lengua van escritos los irregulares y una lista de regulares corrientes; las formas salen de las reglas. De un verbo que no está en ninguna de las dos se avisa.
   Un «-» es una forma que no se usa. Pruebas: pruebas/verbos.mjs */
(function (raiz) {
  'use strict';
  const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ß/g, 'ss').replace(/œ/g, 'oe').replace(/[’`´]/g, "'"), pal = s => s.trim().split(/\s+/), lista = (s, i = 0) => Object.fromEntries(s.trim().split('\n').map(l => { const x = l.split('|').map(y => y.trim()); return [x[i], x]; })), con = (r, e) => pal(e).map(x => (x === '-' ? '-' : r + (x === '0' ? '' : x)));

  /* ---------- francés ---------- */
  // infinitivo | presente | participio | auxiliar | raíz del futuro | subjuntivo | raíz del imperfecto
  const FR = lista(`
être|suis es est sommes êtes sont|été|a|ser|sois sois soit soyons soyez soient|ét
avoir|ai as a avons avez ont|eu|a|aur|aie aies ait ayons ayez aient|
aller|vais vas va allons allez vont|allé|e|ir|aille ailles aille allions alliez aillent|
faire|fais fais fait faisons faites font|fait|a|fer|fasse fasses fasse fassions fassiez fassent|
dire|dis dis dit disons dites disent|dit|a|||
pouvoir|peux peux peut pouvons pouvez peuvent|pu|a|pourr|puisse puisses puisse puissions puissiez puissent|
vouloir|veux veux veut voulons voulez veulent|voulu|a|voudr|veuille veuilles veuille voulions vouliez veuillent|
devoir|dois dois doit devons devez doivent|dû|a|devr||
savoir|sais sais sait savons savez savent|su|a|saur|sache saches sache sachions sachiez sachent|
venir|viens viens vient venons venez viennent|venu|e|viendr||
tenir|tiens tiens tient tenons tenez tiennent|tenu|a|tiendr||
voir|vois vois voit voyons voyez voient|vu|a|verr||
prendre|prends prends prend prenons prenez prennent|pris|a|||
mettre|mets mets met mettons mettez mettent|mis|a|||
partir|pars pars part partons partez partent|parti|e|||
sortir|sors sors sort sortons sortez sortent|sorti|e|||
dormir|dors dors dort dormons dormez dorment|dormi|a|||
sentir|sens sens sent sentons sentez sentent|senti|a|||
servir|sers sers sert servons servez servent|servi|a|||
écrire|écris écris écrit écrivons écrivez écrivent|écrit|a|||
lire|lis lis lit lisons lisez lisent|lu|a|||
boire|bois bois boit buvons buvez boivent|bu|a|||
croire|crois crois croit croyons croyez croient|cru|a|||
connaître|connais connais connaît connaissons connaissez connaissent|connu|a|||
paraître|parais parais paraît paraissons paraissez paraissent|paru|a|||
recevoir|reçois reçois reçoit recevons recevez reçoivent|reçu|a|recevr||
apercevoir|aperçois aperçois aperçoit apercevons apercevez aperçoivent|aperçu|a|apercevr||
décevoir|déçois déçois déçoit décevons décevez déçoivent|déçu|a|décevr||
vivre|vis vis vit vivons vivez vivent|vécu|a|||
suivre|suis suis suit suivons suivez suivent|suivi|a|||
ouvrir|ouvre ouvres ouvre ouvrons ouvrez ouvrent|ouvert|a|||
inscrire|inscris inscris inscrit inscrivons inscrivez inscrivent|inscrit|a|||
offrir|offre offres offre offrons offrez offrent|offert|a|||
souffrir|souffre souffres souffre souffrons souffrez souffrent|souffert|a|||
courir|cours cours court courons courez courent|couru|a|courr||
mourir|meurs meurs meurt mourons mourez meurent|mort|e|mourr||
naître|nais nais naît naissons naissez naissent|né|e|||
conduire|conduis conduis conduit conduisons conduisez conduisent|conduit|a|||
construire|construis construis construit construisons construisez construisent|construit|a|||
plaire|plais plais plaît plaisons plaisez plaisent|plu|a|||
rire|ris ris rit rions riez rient|ri|a|||
envoyer|envoie envoies envoie envoyons envoyez envoient|envoyé|a|enverr||
interdire|interdis interdis interdit interdisons interdisez interdisent|interdit|a|||
falloir|- - faut - - -|fallu|a|faudr|- - faille - - -|fall
pleuvoir|- - pleut - - -|plu|a|pleuvr|- - pleuve - - -|pleuv`);
  // los que se conjugan como otro: infinitivo > modelo, y el auxiliar si cambia
  for (const l of `devenir intervenir parvenir revenir>venir e;souvenir>venir e;appartenir contenir maintenir obtenir retenir soutenir>tenir;apprendre comprendre entreprendre reprendre surprendre>prendre;admettre permettre promettre remettre soumettre transmettre>mettre;repartir>partir e;ressortir>sortir e;endormir>dormir;ressentir>sentir;décrire>écrire;relire élire>lire;reconnaître>connaître;disparaître>paraître;apparaître>paraître e;survivre>vivre;poursuivre>suivre;couvrir découvrir>ouvrir;parcourir>courir;introduire produire réduire séduire traduire détruire>conduire;sourire>rire;refaire satisfaire>faire;redire>dire;revoir>voir;renvoyer>envoyer`.split(';')) { const [a, b] = l.split('>'), [mo, ax] = b.split(' '); for (const v of a.split(' ')) { const M = FR[mo], cola = mo.replace(/^(?:cond|constr)/, ''), pre = v.slice(0, v.length - cola.length), base = mo.slice(0, mo.length - cola.length), c = s => s && pal(s).map(x => (x === '-' ? x : pre + x.slice(base.length))).join(' '); FR[v] = [v, c(M[1]), c(M[2]), ax || M[3], c(M[4]), c(M[5]), c(M[6])]; } }
  const FE = pal('arriver entrer rentrer rester tomber monter retourner descendre'), FD = pal('monter descendre sortir rentrer retourner'), F1 = pal(`parler aimer adorer détester travailler étudier jouer écouter regarder chercher trouver donner demander penser habiter marcher utiliser aider changer manger voyager nager partager protéger ranger déménager encourager commencer avancer remplacer placer annoncer lancer acheter lever mener peser geler emmener promener enlever amener appeler rappeler jeter rejeter projeter préférer espérer répéter considérer compléter posséder suggérer exagérer révéler célébrer inquiéter régler céder employer nettoyer essuyer essayer payer créer oublier crier expliquer visiter gagner inviter fermer laver réveiller coucher habiller amuser douter arrêter continuer décider développer éviter polluer recycler réserver respecter sauver téléphoner tuer montrer raconter rencontrer porter quitter participer discuter critiquer améliorer augmenter diminuer consommer conseiller garder imaginer influencer lutter menacer mériter refuser remarquer remercier signer signifier terminer tourner tromper traiter traverser troubler passer chanter danser dessiner cuisiner préparer embrasser épouser ennuyer lancer proposer publier réaliser voler casser cacher compter coûter couper déjeuner dîner durer accepter accompagner ajouter allumer apporter attraper dépenser déranger empêcher enseigner fêter fumer goûter installer intéresser louer noter occuper organiser oser pleurer plonger poser présenter prêter prouver rêver sembler skier souhaiter surfer tenter toucher vérifier arriver entrer rentrer rester tomber monter retourner`), F2 = pal('finir choisir réussir réfléchir grandir obéir désobéir remplir vieillir rajeunir guérir punir bâtir établir nourrir réunir agir réagir saisir applaudir investir ralentir maigrir grossir rougir avertir définir envahir fournir garantir'), F3 = pal('vendre attendre entendre répondre perdre rendre descendre défendre dépendre étendre fondre mordre tendre suspendre');
  const PF = ['je', 'tu', 'il, elle', 'nous', 'vous', 'ils, elles'], RF = ['me', 'te', 'se', 'nous', 'vous', 'se'], voc = /^[aeiouyhéèêâîôûœ]/i, jota = (p, f) => (p === 'je' && voc.test(f) ? "j'" : `${p} `), me = (i, x) => (voc.test(x) && /e$/.test(RF[i]) ? RF[i].replace(/e$/, "'") : `${RF[i]} `);
  function frances(v, refl) {
    let pr, pp, ax = 'a', fu, su, im, reg = 0; const X = FR[v];
    if (X) { pr = pal(X[1]); pp = X[2]; ax = X[3]; fu = X[4]; su = X[5] && pal(X[5]); im = X[6]; if (/(?:ouvrir|ffrir|voyer)$/.test(v)) reg = 1; }
    else if (/er$/.test(v)) {
      const r = v.slice(0, -2); let d = r, u = r; reg = 1; pp = r + 'é'; if (/(?:appel|rappel|jet|épel)$/.test(r)) d = r + r.slice(-1); else if (/e[^aeiouyéèêâîôû]$/.test(r)) d = r.replace(/e(.)$/, 'è$1'); else if (/é[^aeiouy]{1,2}$/.test(r)) d = r.replace(/é([^aeiouy]{1,2})$/, 'è$1'); else if (/[aou]y$/.test(r)) d = r.replace(/y$/, 'i'); const du = /é[^aeiouy]{1,2}$/.test(r) ? r : d; if (/g$/.test(r)) u = r + 'e'; if (/c$/.test(r)) u = r.slice(0, -1) + 'ç';
      pr = [d + 'e', d + 'es', d + 'e', u + 'ons', r + 'ez', d + 'ent']; fu = du + 'er'; if (/g$/.test(r) && /é/.test(d) === false && /è/.test(d)) pr[5] = d + 'ent'; if (FE.includes(v)) ax = 'e';
    } else if (F2.includes(v) || (/ir$/.test(v) && !/oir$/.test(v))) { const r = v.slice(0, -1); pr = con(r, 's s t ssons ssez ssent'); pp = r; } else if (/re$/.test(v) && !/[iî]re$/.test(v)) { const r = v.slice(0, -2); pr = con(r, 's s 0 ons ez ent'); pp = r + 'u'; if (FE.includes(v)) ax = 'e'; } else return null;
    const uni = pr[0] === '-'; fu = fu || v.replace(/e$/, ''); const nos = im || (uni ? '' : pr[3].replace(/ons$/, '')), sua = nos.replace(/ge$/, 'g').replace(/ç$/, 'c'), T = {}, mix = l => l.map((x, i) => (uni && i !== 2 ? '-' : x)); su = su || [...con(pr[5].replace(/ent$/, ''), 'e es e'), sua + 'ions', sua + 'iez', pr[5]];
    const f0 = l => mix(l).map((x, i) => (x === '-' ? '-' : refl ? `${PF[i]} ${me(i, x)}${x}` : jota(uni ? 'il' : PF[i], x) + x)), I = con(nos, 'ais ais ait 0 0 aient'); I[3] = sua + 'ions'; I[4] = sua + 'iez'; if (refl) ax = 'e';
    const AU = { a: { p: pal(FR.avoir[1]), i: con('av', 'ais ais ait ions iez aient') }, e: { p: pal(FR.être[1]), i: con('ét', 'ais ais ait ions iez aient') } }[ax], PP = i => (ax === 'e' ? pp + ['(e)', '(e)', '(e)', '(e)s', '(e)(s)', '(e)s'][i] : pp);
    T.présent = f0(pr); T.imparfait = f0(I); T['passé composé'] = f0(AU.p.map((x, i) => `${x} ${PP(i)}`)); T['plus-que-parfait'] = f0(AU.i.map((x, i) => `${x} ${PP(i)}`)); T['futur simple'] = f0(con(fu, 'ai as a ons ez ont')); T['futur proche'] = mix(pal(FR.aller[1])).map((x, i) => (x === '-' ? '-' : `${uni ? 'il' : PF[i]} ${x} ${refl ? me(i, v) : ''}${v}`)); T.conditionnel = f0(con(fu, 'ais ais ait ions iez aient')); T.subjonctif = f0(su).map(x => (x === '-' ? '-' : (/^i/.test(x) ? "qu'" : 'que ') + x));
    if (!uni && !/^(?:pouvoir|devoir)$/.test(v)) { const IM = { être: 'sois soyons soyez', avoir: 'aie ayons ayez', savoir: 'sache sachons sachez', vouloir: 'veuille veuillons veuillez' }[v]; const l = IM ? pal(IM) : [reg || v === 'aller' ? pr[1].replace(/s$/, '') : pr[1], pr[3], pr[4]]; T.impératif = refl ? [`${l[0]}-toi`, `${l[1]}-nous`, `${l[2]}-vous`] : l; }
    T.pp = pp; T.ax = ax; if (!uni) { T.ger = v === 'être' ? 'étant' : v === 'avoir' ? 'ayant' : v === 'savoir' ? 'sachant' : `${nos}ant`; } T.irr = X ? 1 : 0; T.uni = uni; return T;
  }

  /* ---------- alemán ---------- */
  // infinitivo | du y er (o las seis del presente) | pasado | participio | auxiliar | Konjunktiv II
  const DE = lista(`
sein|bin bist ist sind seid sind|war|gewesen|s|wäre
haben|habe hast hat haben habt haben|hatte|gehabt|h|hätte
werden|werde wirst wird werden werdet werden|wurde|geworden|s|würde
können|kann kannst kann können könnt können|konnte|gekonnt|h|könnte
müssen|muss musst muss müssen müsst müssen|musste|gemusst|h|müsste
dürfen|darf darfst darf dürfen dürft dürfen|durfte|gedurft|h|dürfte
sollen|soll sollst soll sollen sollt sollen|sollte|gesollt|h|sollte
wollen|will willst will wollen wollt wollen|wollte|gewollt|h|wollte
mögen|mag magst mag mögen mögt mögen|mochte|gemocht|h|möchte
wissen|weiß weißt weiß wissen wisst wissen|wusste|gewusst|h|wüsste
tun|tue tust tut tun tut tun|tat|getan|h|
gehen||ging|gegangen|s|
kommen||kam|gekommen|s|
fahren|fährst fährt|fuhr|gefahren|s|
laufen|läufst läuft|lief|gelaufen|s|
fliegen||flog|geflogen|s|
schwimmen||schwamm|geschwommen|s|
bleiben||blieb|geblieben|s|
steigen||stieg|gestiegen|s|
fallen|fällst fällt|fiel|gefallen|s|
sterben|stirbst stirbt|starb|gestorben|s|
wachsen|wächst wächst|wuchs|gewachsen|s|
springen||sprang|gesprungen|s|
schwinden||schwand|geschwunden|s|
stehen||stand|gestanden|h|
sprechen|sprichst spricht|sprach|gesprochen|h|
sehen|siehst sieht|sah|gesehen|h|
lesen|liest liest|las|gelesen|h|
essen|isst isst|aß|gegessen|h|
trinken||trank|getrunken|h|
nehmen|nimmst nimmt|nahm|genommen|h|
geben|gibst gibt|gab|gegeben|h|
finden||fand|gefunden|h|
schreiben||schrieb|geschrieben|h|
schlafen|schläfst schläft|schlief|geschlafen|h|
treffen|triffst trifft|traf|getroffen|h|
helfen|hilfst hilft|half|geholfen|h|
werfen|wirfst wirft|warf|geworfen|h|
tragen|trägst trägt|trug|getragen|h|
waschen|wäschst wäscht|wusch|gewaschen|h|
schlagen|schlägst schlägt|schlug|geschlagen|h|
laden|lädst lädt|lud|geladen|h|
lassen|lässt lässt|ließ|gelassen|h|
halten|hältst hält|hielt|gehalten|h|
rufen||rief|gerufen|h|
heißen||hieß|geheißen|h|
sitzen||saß|gesessen|h|
liegen||lag|gelegen|h|
ginnen||gann|gonnen|h|
winnen||wann|wonnen|h|
singen||sang|gesungen|h|
ziehen||zog|gezogen|h|
schließen||schloss|geschlossen|h|
lieren||lor|loren|h|
bitten||bat|gebeten|h|
schneiden||schnitt|geschnitten|h|
leiden||litt|gelitten|h|
gessen|gisst gisst|gaß|gessen|h|
brechen|brichst bricht|brach|gebrochen|h|
stehlen|stiehlst stiehlt|stahl|gestohlen|h|
fehlen_|fiehlst fiehlt|fahl|fohlen|h|
raten|rätst rät|riet|geraten|h|
scheinen||schien|geschienen|h|
streiten||stritt|gestritten|h|
treten|trittst tritt|trat|getreten|s|
lügen||log|gelogen|h|
bieten||bot|geboten|h|
genießen||genoss|genossen|h|
fangen|fängst fängt|fing|gefangen|h|
binden||band|gebunden|h|
zwingen||zwang|gezwungen|h|
scheiden||schied|geschieden|h|
unterscheiden||unterschied|unterschieden|h|
gleichen||glich|geglichen|h|
greifen||griff|gegriffen|h|
leihen||lieh|geliehen|h|
meiden||mied|gemieden|h|
messen|misst misst|maß|gemessen|h|
bringen||brachte|gebracht|h|
denken||dachte|gedacht|h|
kennen||kannte|gekannt|h|
nennen||nannte|genannt|h|
rennen||rannte|gerannt|s|
brennen||brannte|gebrannt|h|`);
  DE.fehlen_[0] = 'fehlen'; const DR = pal(`machen sagen spielen lernen arbeiten wohnen kaufen hören fragen antworten leben lieben glauben suchen brauchen zeigen warten kosten reden öffnen rechnen zeichnen atmen studieren telefonieren fotografieren diskutieren informieren interessieren probieren funktionieren organisieren kritisieren passieren reisen wandern folgen landen klettern erinnern kümmern ändern sammeln lächeln feiern kochen lachen weinen tanzen putzen stellen legen setzen schicken danken freuen ärgern wünschen hoffen träumen schützen nutzen benutzen heizen sparen rauchen schmecken dauern fehlen führen hassen holen buchen duschen wachen räumen dienen bezahlen erzählen erklären besuchen versuchen gehören übersetzen überzeugen überraschen übernachten unterrichten unterstützen wiederholen verbessern bestellen verkaufen vorstellen einkaufen aufhören aufmachen zumachen ausmachen aufräumen aufwachen abholen mitmachen anmelden melden bauen fühlen gründen heiraten kämpfen malen packen planen teilen testen trennen üben verändern verdienen vermissen verschmutzen verwenden wechseln zahlen zerstören zählen basteln surfen joggen chatten`), DS = pal('passieren reisen wandern folgen landen klettern aufwachen verreisen entstehen vergehen verschwinden entkommen erscheinen aufstehen einschlafen aufwachsen umziehen joggen'), DH = pal('bekommen erfahren gefallen begehen besteigen betreten');
  const SEP = pal('zusammen zurück kennen statt teil fern weiter fest nach vorbei auf aus ein mit vor los weg her hin an ab zu um'), INS = pal('miss emp ent ver zer be er ge'), PA = ['ich', 'du', 'er, sie, es', 'wir', 'ihr', 'sie, Sie'], RA = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
  function aleman(v, refl) {
    let sep = '', ins = '', b = v, X = DE[v], reg = !X && DR.includes(v); if (!X && !(reg && !SEP.some(p => v.startsWith(p) && DR.includes(v.slice(p.length))))) { for (const p of SEP) if (v.startsWith(p) && (DE[v.slice(p.length)] || DR.includes(v.slice(p.length)) || INS.some(i => v.slice(p.length).startsWith(i) && DE[v.slice(p.length + i.length)]))) { sep = p; b = v.slice(p.length); X = DE[b]; break; } if (!X && !DR.includes(b)) for (const p of INS) if (b.startsWith(p)) { const y = b.slice(p.length), Y = p === 'emp' && y === 'fehlen' ? DE.fehlen_ : DE[y]; if (Y) { ins = p; X = Y; break; } if (DR.includes(y)) { ins = p; break; } } }
    if (!X && !DR.includes(b) && !(ins && DR.includes(b.slice(ins.length)))) reg = 0; else reg = 1; const c = X ? X[0] : b, r = c.replace(/e?n$/, ''), el = /eln$/.test(c), er = /ern$/.test(c), te = /[td]$/.test(r) || /(?:[^aeiouäöülrhmn]|ch)[mn]$/.test(r), si = /[sßzx]$/.test(r), pg = X ? ins : '';
    if (!/n$/.test(v)) return null; let pr; if (X && pal(X[1]).length === 6) pr = pal(X[1]); else { const [d, e] = X && X[1] ? pal(X[1]) : [r + (te ? 'est' : si ? 't' : 'st'), r + (te ? 'et' : 't')]; pr = [el ? r.replace(/el$/, 'le') : r + 'e', d, e, c, r + (te ? 'et' : 't'), c]; } pr = pr.map(x => pg + x);
    let pa; if (X) { const p0 = pg + X[2], de = /te$|de$/.test(X[2]) && /te$|wurde$/.test(X[2]); pa = de ? con(p0, '0 st 0 n t n') : [p0, p0 + (/[td]$/.test(p0) ? 'est' : /[sßz]$/.test(p0) ? 't' : 'st'), p0, p0 + 'en', p0 + (/[td]$/.test(p0) ? 'et' : 't'), p0 + 'en']; } else pa = con(r + (te ? 'ete' : 'te'), '0 st 0 n t n');
    const p1 = X ? (ins ? ins + X[3].replace(/^ge(?!no|gessen$)/, '') : X[3]) : (ins || /ieren$/.test(c) || /^(?:be|ver|er|ent|zer|ge|miss|über|unter|wieder)/.test(b) && !/^(?:unterricht)$/.test(b) ? '' : 'ge') + r + (te ? 'et' : 't'), pp = sep + (X && ins && ins === 'ver' && c === 'gessen' ? 'vergessen' : p1), ax = DS.includes(v) || DS.includes(b) && !DH.includes(v) && !ins ? 's' : DH.includes(v) ? 'h' : X ? (ins && !DS.includes(v) ? 'h' : X[4]) : 'h';
    const ref = i => (refl ? ` ${RA[i]}` : ''), f = l => l.map((x, i) => `${PA[i]} ${x}${ref(i)}${sep ? ` ${sep}` : ''}`), H = DE.haben, S = DE.sein, W = DE.werden, au = pal((ax === 's' ? S : H)[1]), ap = con(ax === 's' ? 'war' : 'hatte', ax === 's' ? '0 st 0 en t en' : '0 st 0 n t n'), T = {};
    T.Präsens = f(pr); T.Präteritum = f(pa); T.Perfekt = au.map((x, i) => `${PA[i]} ${x}${ref(i)} ${pp}`); T.Plusquamperfekt = ap.map((x, i) => `${PA[i]} ${x}${ref(i)} ${pp}`); T['Futur I'] = pal(W[1]).map((x, i) => `${PA[i]} ${x}${ref(i)} ${v}`); T['Konjunktiv II'] = X && X[5] && !ins && !sep ? con(X[5], '0 st 0 n t n').map((x, i) => `${PA[i]} ${x}`) : con('würde', '0 st 0 n t n').map((x, i) => `${PA[i]} ${x}${ref(i)} ${v}`);
    if (!X || !/^(?:können|müssen|dürfen|sollen|wollen|mögen|wissen)$/.test(X[0])) { const e3 = X && pr[2].slice(pg.length), du = c === 'sein' ? 'sei' : c === 'werden' ? 'werde' : c === 'haben' ? 'hab' : c === 'tun' ? 'tu' : X && X[1] && /i/.test(e3) && !/[äi]/.test(r) ? pg + (e3 === 'tritt' ? e3 : e3.replace(/t$/, '')) : el ? pr[0] : te || er ? pg + r + 'e' : pg + r, s2 = sep ? ` ${sep}` : ''; T.Imperativ = [`${du}${refl ? ' dich' : ''}${s2}`, `${pr[4]}${refl ? ' euch' : ''}${s2}`, `${c === 'sein' ? 'seien' : pr[5]} Sie${refl ? ' sich' : ''}${s2}`]; }
    T.pp = pp; T.ax = ax; T.irr = X ? 1 : 0; T.sep = sep; T.raro = !reg; return T;
  }

  /* ---------- italiano ---------- */
  // infinitivo | presente | participio | auxiliar | raíz del futuro | congiuntivo (io, noi, loro) | raíz del imperfecto
  const IT = lista(`
essere|sono sei è siamo siete sono|stato|e|sar|sia siamo siano|
avere|ho hai ha abbiamo avete hanno|avuto|a|avr|abbia abbiamo abbiano|
andare|vado vai va andiamo andate vanno|andato|e|andr|vada andiamo vadano|
fare|faccio fai fa facciamo fate fanno|fatto|a|far|faccia facciamo facciano|face
dire|dico dici dice diciamo dite dicono|detto|a|dir|dica diciamo dicano|dice
venire|vengo vieni viene veniamo venite vengono|venuto|e|verr|venga veniamo vengano|
stare|sto stai sta stiamo state stanno|stato|e|star|stia stiamo stiano|
dare|do dai dà diamo date danno|dato|a|dar|dia diamo diano|
potere|posso puoi può possiamo potete possono|potuto|a|potr|possa possiamo possano|
volere|voglio vuoi vuole vogliamo volete vogliono|voluto|a|vorr|voglia vogliamo vogliano|
dovere|devo devi deve dobbiamo dovete devono|dovuto|a|dovr|debba dobbiamo debbano|
sapere|so sai sa sappiamo sapete sanno|saputo|a|sapr|sappia sappiamo sappiano|
uscire|esco esci esce usciamo uscite escono|uscito|e||esca usciamo escano|
riuscire|riesco riesci riesce riusciamo riuscite riescono|riuscito|e||riesca riusciamo riescano|
rimanere|rimango rimani rimane rimaniamo rimanete rimangono|rimasto|e|rimarr|rimanga rimaniamo rimangano|
tenere|tengo tieni tiene teniamo tenete tengono|tenuto|a|terr|tenga teniamo tengano|
bere|bevo bevi beve beviamo bevete bevono|bevuto|a|berr|beva beviamo bevano|beve
scegliere|scelgo scegli sceglie scegliamo scegliete scelgono|scelto|a||scelga scegliamo scelgano|
togliere|tolgo togli toglie togliamo togliete tolgono|tolto|a||tolga togliamo tolgano|
salire|salgo sali sale saliamo salite salgono|salito|e||salga saliamo salgano|
morire|muoio muori muore moriamo morite muoiono|morto|e||muoia moriamo muoiano|
piacere|piaccio piaci piace piacciamo piacete piacciono|piaciuto|e||piaccia piacciamo piacciano|
spegnere|spengo spegni spegne spegniamo spegnete spengono|spento|a||spenga spegniamo spengano|
tradurre|traduco traduci traduce traduciamo traducete traducono|tradotto|a|tradurr|traduca traduciamo traducano|traduce
produrre|produco produci produce produciamo producete producono|prodotto|a|produrr|produca produciamo producano|produce
ridurre|riduco riduci riduce riduciamo riducete riducono|ridotto|a|ridurr|riduca riduciamo riducano|riduce
porre|pongo poni pone poniamo ponete pongono|posto|a|porr|ponga poniamo pongano|pone
proporre|propongo proponi propone proponiamo proponete propongono|proposto|a|proporr|proponga proponiamo propongano|propone
vedere||visto|a|vedr||
vivere||vissuto|a|vivr||
cadere||caduto|e|cadr||`);
  // regulares en todo menos en el participio, y con su auxiliar
  const IP = Object.fromEntries('mettere messo;ammettere ammesso;permettere permesso;promettere promesso;prendere preso;apprendere appreso;comprendere compreso;sorprendere sorpreso;scrivere scritto;descrivere descritto;iscrivere iscritto;leggere letto;chiedere chiesto;rispondere risposto;chiudere chiuso;aprire aperto;offrire offerto;soffrire sofferto;coprire coperto;scoprire scoperto;perdere perso;correre corso;decidere deciso;vincere vinto;rompere rotto;piangere pianto;ridere riso;sorridere sorriso;conoscere conosciuto;riconoscere riconosciuto;crescere cresciuto e;nascere nato e;spendere speso;accendere acceso;scendere sceso e;succedere successo e;discutere discusso;difendere difeso;uccidere ucciso;dipingere dipinto;distruggere distrutto;proteggere protetto;risolvere risolto;credere creduto;vendere venduto;ricevere ricevuto;ripetere ripetuto;temere temuto;esprimere espresso;condividere condiviso;dividere diviso;raggiungere raggiunto;aggiungere aggiunto;nascondere nascosto'.split(';').map(x => { const [a, b, c] = x.split(' '); return [a, [b, c || 'a']]; })), ISC = pal('finire capire preferire pulire spedire costruire unire colpire reagire agire restituire diminuire suggerire garantire guarire favorire impedire tradire contribuire distribuire stupire ferire'), INO = pal('dormire partire sentire servire seguire vestire divertire aprire offrire soffrire coprire scoprire fuggire avvertire investire bollire'), I1 = pal('parlare mangiare studiare giocare cercare pagare cominciare lasciare viaggiare lavorare abitare amare ascoltare guardare comprare aspettare aiutare pensare trovare portare usare imparare insegnare ricordare dimenticare spiegare incontrare invitare cantare ballare camminare chiamare cambiare provare sperare raccontare domandare continuare evitare inquinare riciclare risparmiare utilizzare migliorare aumentare creare arrivare entrare restare tornare diventare alzare svegliare lavare arrabbiare annoiare addormentare preoccupare sbagliare consigliare disegnare cucinare nuotare suonare telefonare visitare girare passare fermare fumare gridare gettare desiderare meritare mostrare organizzare perdonare preparare prenotare regalare rispettare salvare scherzare sembrare sognare spostare superare toccare trattare vietare votare abbracciare baciare lanciare minacciare litigare collegare giudicare criticare'), IE = pal('arrivare entrare restare tornare diventare sembrare partire fuggire guarire');
  const PI = ['io', 'tu', 'lui, lei', 'noi', 'voi', 'loro'], RI = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];
  function italiano(v, refl) {
    const X = IT[v], a = /are$/.test(v), e = /ere$/.test(v), r = v.slice(0, -3); let pr = X && X[1] && pal(X[1]), pp, ax, fu = X && X[4], co = X && X[5] && pal(X[5]); if (!/(?:are|ere|ire|rre)$/.test(v)) return null; const h = /[cg]$/.test(r) && a ? 'h' : '', ci = /[cg]i$/.test(r) && a, ii = /i$/.test(r) && a, isc = ISC.includes(v) || (/ire$/.test(v) && !INO.includes(v) && !X);
    const no = ii ? r + 'amo' : r + h + 'iamo'; if (!pr) pr = a ? [r + 'o', ii ? r : r + h + 'i', r + 'a', no, r + 'ate', r + 'ano'] : e ? con(r, 'o i e iamo ete ono') : isc ? con(r, 'isco isci isce iamo ite iscono') : con(r, 'o i e iamo ite ono'); if (!X && ax === undefined) ax = IE.includes(v) || (IP[v] && IP[v][1] === 'e') ? 'e' : 'a'; if (X) ax = X[3]; if (refl) ax = 'e'; pp = X ? X[2] : IP[v] ? IP[v][0] : r + (a ? 'ato' : e ? 'uto' : 'ito');
    fu = fu || (a ? (ci ? r.slice(0, -1) : r + h) + 'er' : v.slice(0, -1)); if (!co) { const s = a ? (ii ? r : r + h + 'i') : isc ? r + 'isca' : r + 'a'; co = [s, no, s + 'no']; }
    const im = X && X[6] || v.slice(0, -2), I = v === 'essere' ? pal('ero eri era eravamo eravate erano') : con(im, 'vo vi va vamo vate vano'), si = v === 'essere' ? 'fo' : v === 'stare' ? 'ste' : v === 'dare' ? 'de' : im, CI = [si + 'ssi', si + 'ssi', si + 'sse', si + 'ssimo', si + 'ste', si + 'ssero'], CO = [co[0], co[0], co[0], co[1], co[1].replace(/mo$/, 'te'), co[2]], f = l => l.map((x, i) => `${PI[i]} ${refl ? `${RI[i]} ` : ''}${x}`), A = IT[ax === 'e' ? 'essere' : 'avere'], AI = ax === 'e' ? pal('ero eri era eravamo eravate erano') : con('ave', 'vo vi va vamo vate vano'), PP = i => (ax === 'e' ? pp.replace(/o$/, i < 3 ? 'o/a' : 'i/e') : pp), T = {};
    T.presente = f(pr); T.imperfetto = f(I); T['passato prossimo'] = f(pal(A[1]).map((x, i) => `${x} ${PP(i)}`)); T['trapassato prossimo'] = f(AI.map((x, i) => `${x} ${PP(i)}`)); T.futuro = f(con(fu, 'ò ai à emo ete anno')); T.condizionale = f(con(fu, 'ei esti ebbe emmo este ebbero')); T['congiuntivo presente'] = f(CO).map(x => 'che ' + x); T['congiuntivo imperfetto'] = f(CI).map(x => 'che ' + x);
    if (!/^(?:potere|dovere|volere|piacere)$/.test(v)) { const tu = { essere: 'sii', avere: 'abbi', sapere: 'sappi', andare: "vai o va'", fare: "fai o fa'", stare: "stai o sta'", dare: "dai o da'", dire: "di'" }[v] || (a ? pr[2] : pr[1]), voi = { essere: 'siate', avere: 'abbiate', sapere: 'sappiate' }[v] || pr[4]; T.imperativo = refl ? [`${tu}ti`, `si ${CO[2]}`, `${pr[3]}ci`, `${voi}vi`] : [tu, CO[2], pr[3], voi]; }
    T.pp = pp; T.ax = ax; T.ger = im.replace(/e$/, 'endo').replace(/i$/, 'endo').replace(/a$/, 'ando'); T.irr = X ? 1 : IP[v] ? 2 : 0; return T;
  }

  /* ---------- portugués de Portugal ---------- */
  // infinitivo | presente | pretérito perfeito | imperfeito | particípio | raíz del futuro | presente do conjuntivo (raíz sin la última vocal)
  const PT = lista(`
ser|sou és é somos sois são|fui foste foi fomos fostes foram|era eras era éramos éreis eram|sido||seja sejas seja sejamos sejais sejam
estar|estou estás está estamos estais estão|estive estiveste esteve estivemos estivestes estiveram||estado||esteja estejas esteja estejamos estejais estejam
ter|tenho tens tem temos tendes têm|tive tiveste teve tivemos tivestes tiveram|tinha tinhas tinha tínhamos tínheis tinham|tido||tenha tenhas tenha tenhamos tenhais tenham
haver|hei hás há havemos haveis hão|houve houveste houve houvemos houvestes houveram||havido||haja hajas haja hajamos hajais hajam
ir|vou vais vai vamos ides vão|fui foste foi fomos fostes foram|ia ias ia íamos íeis iam|ido||vá vás vá vamos vades vão
vir|venho vens vem vimos vindes vêm|vim vieste veio viemos viestes vieram|vinha vinhas vinha vínhamos vínheis vinham|vindo||venha venhas venha venhamos venhais venham
fazer|faço fazes faz fazemos fazeis fazem|fiz fizeste fez fizemos fizestes fizeram||feito|far|faça faças faça façamos façais façam
dizer|digo dizes diz dizemos dizeis dizem|disse disseste disse dissemos dissestes disseram||dito|dir|diga digas diga digamos digais digam
trazer|trago trazes traz trazemos trazeis trazem|trouxe trouxeste trouxe trouxemos trouxestes trouxeram||trazido|trar|traga tragas traga tragamos tragais tragam
poder|posso podes pode podemos podeis podem|pude pudeste pôde pudemos pudestes puderam||podido||possa possas possa possamos possais possam
querer|quero queres quer queremos quereis querem|quis quiseste quis quisemos quisestes quiseram||querido||queira queiras queira queiramos queirais queiram
saber|sei sabes sabe sabemos sabeis sabem|soube soubeste soube soubemos soubestes souberam||sabido||saiba saibas saiba saibamos saibais saibam
pôr|ponho pões põe pomos pondes põem|pus puseste pôs pusemos pusestes puseram|punha punhas punha púnhamos púnheis punham|posto|por|ponha ponhas ponha ponhamos ponhais ponham
ver|vejo vês vê vemos vedes veem|vi viste viu vimos vistes viram||visto||veja vejas veja vejamos vejais vejam
dar|dou dás dá damos dais dão|dei deste deu demos destes deram||dado||dê dês dê dêmos deis deem
ler|leio lês lê lemos ledes leem|li leste leu lemos lestes leram||lido||leia leias leia leiamos leiais leiam
crer|creio crês crê cremos credes creem|cri creste creu cremos crestes creram||crido||creia creias creia creiamos creiais creiam
sair|saio sais sai saímos saís saem|saí saíste saiu saímos saístes saíram|saía saías saía saíamos saíeis saíam|saído||saia saias saia saiamos saiais saiam
cair|caio cais cai caímos caís caem|caí caíste caiu caímos caístes caíram|caía caías caía caíamos caíeis caíam|caído||caia caias caia caiamos caiais caiam
subir|subo sobes sobe subimos subis sobem||||| 
fugir|fujo foges foge fugimos fugis fogem|||||fuja fujas fuja fujamos fujais fujam`);
  for (const k in PT) while (PT[k].length < 7) PT[k].push('');
  // solo cambia la primera persona, y con ella todo el conjuntivo
  const P1 = Object.fromEntries('pedir peço;medir meço;ouvir ouço;perder perco;dormir durmo;sentir sinto;servir sirvo;preferir prefiro;vestir visto;seguir sigo;conseguir consigo;mentir minto;divertir divirto;cobrir cubro;descobrir descubro;repetir repito;valer valho;despedir despeço;sugerir sugiro;ferir firo'.split(';').map(x => x.split(' '))), PP_ = Object.fromEntries('escrever escrito;descrever descrito;abrir aberto;cobrir coberto;descobrir descoberto;ganhar ganho;gastar gasto;pagar pago'.split(';').map(x => x.split(' '))), PG = pal('falar estudar trabalhar gostar comprar morar andar jogar chegar ficar pagar começar brincar procurar explicar dançar amar cantar pensar ajudar encontrar esperar levar olhar mudar viajar usar acabar deixar lavar levantar chamar lembrar entrar voltar passar parar tomar contar mostrar tentar aproveitar melhorar aumentar poupar poluir_ reciclar ganhar gastar acordar almoçar jantar passear recear nadar praticar tocar utilizar criar visitar beber comer correr viver_ aprender vender escrever descrever conhecer esquecer parecer acontecer nascer crescer proteger receber responder compreender entender mover sofrer escolher defender abrir partir decidir assistir existir discutir dividir permitir exigir dirigir corrigir desistir cumprir garantir imprimir viver').filter(x => !/_$/.test(x)), PU = ['eu', 'tu', 'ele, ela', 'nós', 'vós', 'eles, elas'], ag = { a: 'á', e: 'ê', i: 'í', é: 'é' };
  function portugues(v) {
    const X = PT[v], c = v === 'pôr' ? 'e' : v.slice(-2, -1).replace('ô', 'e'), r = v.slice(0, -2), T = {}, f = l => l.map((x, i) => (x === '-' ? '-' : `${PU[i]} ${x}`)); if (!/(?:[aei]|ô)r$/.test(v)) return null; const g = (i) => X && X[i] ? pal(X[i]) : null, ear = /ear$/.test(v), r1 = P1[v] ? P1[v].slice(0, -1) : c === 'a' ? r : r.replace(/c$/, 'ç').replace(/g$/, 'j').replace(/gu$/, 'g');
    const pr = g(1) || (ear ? [r + 'io', r + 'ias', r + 'ia', r + 'amos', r + 'ais', r + 'iam'] : [r1 + 'o', ...(c === 'a' ? con(r, 'as a amos ais am') : c === 'e' ? con(r, 'es e emos eis em') : con(r, 'es e imos is em'))]), qa = r.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/ç$/, 'c');
    const pe = g(2) || (c === 'a' ? [qa + 'ei', ...con(r, 'aste ou ámos astes aram')] : c === 'e' ? con(r, 'i este eu emos estes eram') : con(r, 'i iste iu imos istes iram')), im = g(3) || (c === 'a' ? con(r, 'ava avas ava ávamos áveis avam') : con(r, 'ia ias ia íamos íeis iam')), cj = g(6) || (ear ? [r + 'ie', r + 'ies', r + 'ie', r + 'emos', r + 'eis', r + 'iem'] : c === 'a' ? con(qa, 'e es e emos eis em') : con((X && X[1] ? pr[0].slice(0, -1) : r1), 'a as a amos ais am')), pp = X && X[4] || PP_[v] || r + (c === 'a' ? 'ado' : 'ido'), fu = X && X[5] || v;
    // de la tercera del plural del perfeito salen los otros dos tiempos del conjuntivo
    const b = pe[5].replace(/ram$/, ''), fin = b.slice(-1), hi = /[aeiou]í$/.test(b), ac = /^(?:fo)$/.test(b) ? 'fô' : hi ? b : b.slice(0, -1) + (fin === 'e' && X && !/^(?:le|cre)$/.test(b) ? 'é' : ag[fin] || fin), IC = [b + 'sse', b + 'sses', b + 'sse', ac + 'ssemos', ac + 'sseis', b + 'ssem'], b2 = hi ? b.replace(/í$/, 'i') : b, FC = [b2 + 'r', b + 'res', b2 + 'r', b2 + 'rmos', b2 + 'rdes', b + 'rem'], iv = v === 'pôr' ? 'por' : v, ih = /[aeou]ir$/.test(v) && !/[gq]uir$/.test(v) ? v.replace(/ir$/, 'ír') : iv;
    const AX = PT.ter; T.presente = f(pr); T['pretérito perfeito'] = f(pe); T['pretérito imperfeito'] = f(im); T['mais-que-perfeito composto'] = f(pal(AX[3]).map(x => `${x} ${pp}`)); T['pretérito perfeito composto'] = f(pal(AX[1]).map(x => `${x} ${pp}`)); T.futuro = f(con(fu, 'ei ás á emos eis ão')); T.condicional = f(con(fu, 'ia ias ia íamos íeis iam')); T['presente do conjuntivo'] = f(cj).map(x => 'que ' + x); T['imperfeito do conjuntivo'] = f(IC).map(x => 'se ' + x); T['futuro do conjuntivo'] = f(FC).map(x => 'quando ' + x); T['infinitivo pessoal'] = f([v, ih + 'es', v, iv + 'mos', iv + 'des', ih + 'em']); T.pp = pp; T.ger = v === 'pôr' ? 'pondo' : v.slice(0, -1) + 'ndo'; T.irr = X ? 1 : P1[v] || PP_[v] ? 2 : 0; return T;
  }

  /* ---------- cómo se piden ---------- */
  const L = {
    frances: { n: 'francés', m: 'Francés', f: frances, dic: () => [...Object.keys(FR), ...F1, ...F2, ...F3], r: /^s(?:e |')/, junto: 0, princ: ['présent', 'imparfait', 'passé composé', 'futur simple'], T: { 'plus-que-parfait': /plus[- ]que[- ]parfait|pluscuam/, 'passé composé': /passe compose|preterito perfecto|\bperfecto\b|\bpasado\b|(?<!participe )\bpasse\b/, 'futur proche': /futur proche|futuro proximo|futuro cercano/, imparfait: /imparfait|imperfecto/, 'futur simple': /\bfuturo?\b/, conditionnel: /conditionnel|condicional/, subjonctif: /subjonctif|subjuntivo/, impératif: /imperatif|imperativo/, 'participe passé': /particip/, gérondif: /gerondif|gerundio/, présent: /\bpresente?\b/ },
      c: { présent: 'verbes', imparfait: 'verbes', 'passé composé': 'verbes', 'plus-que-parfait': 'verbes', 'participe passé': 'verbes', gérondif: 'but-opposition' }, d: 'futur-condition', b: 'verbes',
      como: (t, x, v) => ({ présent: x.irr ? 'Es irregular: se aprende de memoria.' : /er$/.test(v) ? 'Los verbos en *-er*: raíz + *-e, -es, -e, -ons, -ez, -ent*. Solo suenan *-ons* y *-ez*.' : /ir$/.test(v) ? 'Los del segundo grupo, como *finir*, meten *-ss-* en el plural.' : 'Los verbos en *-re*: raíz + *-s, -s*, nada, *-ons, -ez, -ent*.', imparfait: v === 'être' ? 'La única raíz que no sale del presente: *ét-*.' : x.uni ? 'Solo se usa con *il*.' : 'Se coge el *nous* del presente, se quita *-ons* y se pone *-ais, -ais, -ait, -ions, -iez, -aient*.', 'passé composé': x.ax === 'e' ? 'Con *être*, y el participio concuerda con el sujeto: *-e* en femenino, *-s* en plural.' : `Presente de *avoir* + el participio, *${x.pp}*.`, 'plus-que-parfait': `Imparfait de *${x.ax === 'e' ? 'être' : 'avoir'}* + el participio, *${x.pp}*.`, 'futur simple': `${x.irr ? 'Mira la raíz: algunas cambian. Detrás van' : 'El infinitivo, sin la *-e* final si la tiene, más'} *-ai, -as, -a, -ons, -ez, -ont*.`, 'futur proche': '*Aller* en presente + infinitivo.', conditionnel: 'La raíz del futuro con las terminaciones del imparfait.', subjonctif: x.irr === 1 && FR[v] && FR[v][5] ? 'Es irregular: se aprende de memoria.' : 'La raíz sale de *ils* del presente; *nous* y *vous* son iguales que en el imparfait.', impératif: 'Para *tu*, *nous* y *vous*, sin pronombre.', gérondif: '*En* + la raíz de *nous* + *-ant*.', 'participe passé': '' }[t] || '') },
    aleman: { n: 'alemán', m: 'Alemán', f: aleman, dic: () => [...Object.keys(DE).filter(x => !/^(?:fehlen_|schwinden|ginnen|winnen|lieren|gessen)$/.test(x)), ...DR, ...pal('verschwinden beginnen gewinnen verlieren vergessen empfehlen verstehen bekommen besuchen entstehen erfahren gefallen verlassen vergleichen versprechen entscheiden unterscheiden verbringen vermeiden beschreiben besprechen behalten erhalten betreten zerbrechen erkennen verbieten aufstehen anfangen ankommen anrufen aussehen einladen einschlafen fernsehen mitkommen mitnehmen teilnehmen umziehen anziehen ausziehen ausgehen abfahren aussteigen einsteigen umsteigen vorschlagen vorlesen weggehen zurückkommen kennenlernen stattfinden aufgeben ausgeben aufwachsen losfahren mitbringen nachdenken anbieten abnehmen zunehmen vorhaben erscheinen')], r: /^sich /, princ: ['Präsens', 'Präteritum', 'Perfekt', 'Futur I'], T: { Plusquamperfekt: /plusquamperfekt|pluscuam/, Präteritum: /prateritum|praeteritum|imperfekt|imperfecto|preterito(?! perfecto)/, Perfekt: /perfekt|preterito perfecto|\bperfecto\b|\bpasado\b/, 'Konjunktiv II': /konjunktiv|condicional|subjuntivo/, 'Futur I': /\bfuturo?\b/, Imperativ: /imperativ/, 'Partizip II': /partizip|particip/, Präsens: /prasens|praesens|\bpresente?\b/ }, c: { 'Futur I': 'passiv-konjunktiv', 'Konjunktiv II': 'passiv-konjunktiv', Imperativ: 'infinitiv' }, d: 'verben',
      como: (t, x, v) => ({ Präsens: x.sep ? `Es separable: *${x.sep}-* se va al final de la frase. Con *dass* o *weil* vuelve a juntarse.` : x.irr && !/^(?:gehen|kommen|bleiben|stehen|finden|schreiben|trinken|bringen|denken|kennen)$/.test(v) ? 'Fíjate en *du* y *er*: ahí cambia la vocal de muchos verbos fuertes.' : 'Raíz + *-e, -st, -t, -en, -t, -en*.', Präteritum: x.irr ? 'Es irregular. *Ich* y *er* son iguales.' : 'Raíz + *-te*. *Ich* y *er* son iguales.', Perfekt: x.ax === 's' ? `Con *sein* + el participio, *${x.pp}*, que va al final.` : `*Haben* + el participio, *${x.pp}*, que va al final.`, Plusquamperfekt: `*${x.ax === 's' ? 'War' : 'Hatte'}* + el participio, *${x.pp}*.`, 'Futur I': '*Werden* + infinitivo al final. Con una palabra de tiempo, basta el presente.', 'Konjunktiv II': /^(?:sein|haben|werden|können|müssen|dürfen|sollen|wollen|mögen|wissen)$/.test(v) ? 'Este verbo tiene forma propia, y es la que se usa.' : 'Con casi todos los verbos, *würde* + infinitivo.', Imperativ: 'Para *du*, *ihr* y *Sie*.', 'Partizip II': '' }[t] || '') },
    italiano: { n: 'italiano', m: 'Italiano', f: italiano, dic: () => [...Object.keys(IT), ...Object.keys(IP), ...ISC, ...INO, ...I1], r: /^$/, princ: ['presente', 'imperfetto', 'passato prossimo', 'futuro'], T: { 'trapassato prossimo': /trapassato|pluscuam/, 'passato prossimo': /passato prossimo|preterito perfecto|\bperfecto\b|\bpasado\b|\bpassato\b/, 'congiuntivo imperfetto': /congiuntivo imperfetto|imperfett?o de(?:l congiuntivo|l? subjuntivo| subjuntivo)|subjuntivo imperfecto/, 'congiuntivo presente': /congiuntivo|subjuntivo/, imperfetto: /imperfett?o|imperfecto/, futuro: /\bfuturo\b/, condizionale: /condizionale|condicional/, imperativo: /imperativo/, participio: /particip/, gerundio: /gerundio/, presente: /\bpresente\b/ }, c: { futuro: 'discorso-indiretto', condizionale: 'tempo-condizione', gerundio: 'tempo-condizione', 'congiuntivo presente': 'congiuntivo', 'congiuntivo imperfetto': 'congiuntivo', imperativo: 'congiuntivo' }, d: 'grammatica',
      como: (t, x, v) => ({ presente: x.irr === 1 && IT[v][1] ? 'Es irregular: se aprende de memoria.' : /are$/.test(v) ? 'Los verbos en *-are*: raíz + *-o, -i, -a, -iamo, -ate, -ano*.' : /ere$/.test(v) ? 'Los verbos en *-ere*: raíz + *-o, -i, -e, -iamo, -ete, -ono*.' : ISC.includes(v) ? 'Mete *-isc-* en todas menos *noi* y *voi*, como *finire* y *capire*.' : 'Los verbos en *-ire*: raíz + *-o, -i, -e, -iamo, -ite, -ono*.', imperfetto: v === 'essere' ? 'Es irregular: *ero, eri, era…*' : 'Se cambia *-re* por *-vo, -vi, -va, -vamo, -vate, -vano*.', 'passato prossimo': x.ax === 'e' ? 'Con *essere*, y el participio concuerda con el sujeto: *-o, -a, -i, -e*.' : `Presente de *avere* + el participio, *${x.pp}*.`, 'trapassato prossimo': `Imperfetto de *${x.ax === 'e' ? 'essere' : 'avere'}* + el participio, *${x.pp}*.`, futuro: `${/are$/.test(v) && !x.irr ? 'La *-a-* de *-are* pasa a *-e-*. ' : x.irr === 1 ? 'Mira la raíz: algunas cambian. ' : ''}Terminaciones: *-ò, -ai, -à, -emo, -ete, -anno*.`, condizionale: 'La raíz del futuro más *-ei, -esti, -ebbe, -emmo, -este, -ebbero*.', 'congiuntivo presente': '*Io*, *tu* y *lui* son iguales: por eso suele ponerse el pronombre.', 'congiuntivo imperfetto': v === 'essere' ? 'Es irregular: *fossi*.' : 'Terminaciones: *-ssi, -ssi, -sse, -ssimo, -ste, -ssero*.', imperativo: 'Para *tu*, *Lei*, *noi* y *voi*.', participio: '', gerundio: '' }[t] || '') },
    portugues: { n: 'portugués', m: 'Portugués', f: portugues, dic: () => [...Object.keys(PT), ...Object.keys(P1), ...Object.keys(PP_), ...PG], r: /^$/, princ: ['presente', 'pretérito perfeito', 'pretérito imperfeito', 'futuro'], T: { 'mais-que-perfeito composto': /mais[- ]que[- ]perfeito|pluscuam/, 'pretérito perfeito composto': /perfeito composto|perfecto compuesto/, 'imperfeito do conjuntivo': /imperfeito d[oe] conjuntivo|imperfecto d[eo]l? (?:sub|con)juntivo|conjuntivo imperfeito/, 'futuro do conjuntivo': /futuro d[oe]l? (?:con|sub)juntivo|(?:con|sub)juntivo futuro/, 'presente do conjuntivo': /conjuntivo|subjuntivo/, 'infinitivo pessoal': /infinitivo (?:pessoal|personal|flexionado)/, 'pretérito imperfeito': /imperfeito|imperfecto/, 'pretérito perfeito': /perfeito|perfecto|\bpasado\b|preterito/, futuro: /\bfuturo\b/, condicional: /condicional/, 'particípio': /particip/, gerúndio: /gerundio/, presente: /\bpresente\b/ }, c: { 'futuro do conjuntivo': 'futuro-conjuntivo', 'presente do conjuntivo': 'conjuntivo', 'imperfeito do conjuntivo': 'conjuntivo', 'infinitivo pessoal': 'infinitivo-pronomes' }, d: 'tempos',
      como: (t, x, v) => ({ presente: x.irr === 1 ? 'Es irregular: se aprende de memoria.' : P1[v] ? 'Solo cambia la primera persona, y con ella todo el presente do conjuntivo.' : '', 'pretérito perfeito': x.irr === 1 && PT[v][2] ? 'Es irregular, y de *eles* salen el imperfeito y el futuro do conjuntivo.' : /ar$/.test(v) ? 'En Portugal, *nós* lleva tilde: *-ámos*. Así no se confunde con el presente.' : '', 'mais-que-perfeito composto': `*Tinha* + el particípio, *${x.pp}*.`, 'pretérito perfeito composto': `*Tenho* + el particípio, *${x.pp}*. Dice algo que se repite hasta ahora, no un hecho pasado.`, futuro: 'El infinitivo más *-ei, -ás, -á, -emos, -eis, -ão*.' + (x.irr === 1 && PT[v][5] ? ' Aquí la raíz cambia.' : ''), condicional: 'La raíz del futuro más *-ia, -ias, -ia, -íamos, -íeis, -iam*.', 'presente do conjuntivo': x.irr === 1 ? '' : 'Sale de *eu* del presente: se quita la *-o* y se cambia la vocal.', 'imperfeito do conjuntivo': 'De *eles* del perfeito, se quita *-ram* y se pone *-sse*.', 'futuro do conjuntivo': 'De *eles* del perfeito, se quita *-am*. Se usa con *quando*, *se* y *logo que*.', 'infinitivo pessoal': 'El infinitivo más *-es, -mos, -des, -em*.' }[t] || '') }
  };
  const cur = s => s.replace(/\*([^*]+)\*/g, '<i>$1</i>'), esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  let IND = null; const ind = () => { if (IND) return IND; IND = {}; for (const [l, D] of Object.entries(L)) for (const v of new Set(D.dic())) (IND[llano(v)] = IND[llano(v)] || []).push([l, v]); return IND; };
  // todas las formas de una lengua, para «de qué verbo es»
  const FOR = {}; const formas = l => { if (FOR[l]) return FOR[l]; const F = FOR[l] = new Map(), D = L[l]; for (const v of new Set(D.dic())) { const T = D.f(v); if (!T) continue; const mete = (f, t, i) => { const k = llano(f); if (!F.has(k)) F.set(k, []); const a = F.get(k); if (!a.some(x => x[0] === v && x[1] === t && x[2] === i)) a.push([v, t, i]); }; for (const [t, x] of Object.entries(T)) if (Array.isArray(x) && x.length === 6 && !/compos|prossimo|plus|Plus|Perfekt|proche|Futur I|composto|mais/.test(t) && !(t === 'Konjunktiv II' && !(DE[v] && DE[v][5]))) x.forEach((y, i) => { if (y !== '-') mete(y.replace(/^(?:que |qu'|che |se (?=eu|tu|ele|nós|vós|eles)|quando )/, '').replace(/^(?:j'|je |tu |ils?, elles? |il |nous |vous |ich |du |er, sie, es |wir |ihr |sie, Sie |io |lui, lei |noi |voi |loro |eu |ele, ela |nós |vós |eles, elas )/, ''), t, i); }); mete(T.pp, 'pp', -1); } return F; };
  const LG = { frances: /franc|french/, aleman: /aleman|german|deutsch/, italiano: /italian/, portugues: /portugu/ };

  const CAS = /^(?:partir|venir|dormir|sentir|servir|ser|estar|ter|haver|ir|vir|poder|querer|saber|dar|ver|abrir|pedir|medir|andar|amar|cantar|falar|comer|beber|correr|decidir|existir|discutir|dividir|permitir|vestir|seguir|preferir|divertir|mentir|repetir|perder|valer|ferir|cobrir|subir|vender|entender|mover|aprender|comprender|entrar|pagar|jogar|usar|acabar|lavar|levantar|pasar|parar|tomar|contar|mostrar|tentar|criar|visitar|nadar|tocar|utilizar|gastar|ganar|estudar|responder|defender|escolher|nascer|crescer|exigir|dirigir|corregir|cumprir|garantir|imprimir|assistir|sair|cair|finir|punir|unir|ferire|dire|vivre|rire|tenir|obtenir)$/;
  function tabla(l, v, t, x) { const F = x[t]; if (t === 'impératif' || t === 'imperativo' || t === 'Imperativ') { const N = { 'impératif': ['tu', 'nous', 'vous'], Imperativ: ['du', 'ihr', 'Sie'], imperativo: ['tu', 'Lei', 'noi', 'voi'] }[t]; return `<div class="tw"><table class="t"><tbody>${F.map((y, i) => `<tr><th>${N[i]}</th><td>${esc(y)}</td></tr>`).join('')}</tbody></table></div>`; } return `<div class="tw"><table class="t"><tbody>${F.filter(y => y !== '-').map(y => { const [, a, b] = parte(y); return `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`; }).join('')}</tbody></table></div>`; }
  const parte = y => y.match(/^((?:que |qu'|che |se |quando )?(?:j'|je|tu|ils?, elles?|il|nous|vous|ich|du|er, sie, es|wir|ihr|sie, Sie|io|lui, lei|noi|voi|loro|eu|ele, ela|nós|vós|eles, elas)) ?(.*)$/);
  function sale(l, v, t, refl) {
    const D = L[l], x = D.f(v, refl); if (!x) return null; const inf = refl ? (l === 'frances' ? (voc.test(v) ? "s'" : 'se ') + v : l === 'aleman' ? `sich ${v}` : v.replace(/e$/, 'si')) : v, F = [{ t: `${D.m}: gramática de los verbos`, u: `#/m/${l}/${D.c[t] || (t ? D.d : D.b || D.d)}` }], aviso = !D.dic().includes(v) ? `<p>No tengo <i>${esc(v)}</i> en mi lista: lo conjugo como regular. Compruébalo en un diccionario.</p>` : '';
    if (/^(?:participe passé|Partizip II|participio|particípio)$/.test(t || '')) { const ej = { frances: x.ax === 'e' ? `je ${refl ? 'me ' : ''}suis ${x.pp}(e)` : `j'ai ${x.pp}`, aleman: `ich ${x.ax === 's' ? 'bin' : 'habe'}${refl ? ' mich' : ''} ${x.pp}`, italiano: `${x.ax === 'e' ? `${refl ? 'mi ' : ''}sono ${x.pp.replace(/o$/, 'o/a')}` : `ho ${x.pp}`}`, portugues: `tinha ${x.pp}` }[l]; return { h: `<p>El participio de <b>${esc(inf)}</b> es <b>${esc(x.pp)}</b>: <i>${esc(ej)}</i>.</p>${aviso}`, fuentes: F }; }
    if (/^(?:gérondif|gerundio|gerúndio)$/.test(t || '')) return x.ger ? { h: `<p>El gerundio de <b>${esc(inf)}</b> es <b>${l === 'frances' ? `en ${refl ? (voc.test(x.ger) ? "s'" : 'se ') : ''}` : ''}${esc(x.ger)}</b>.</p>${aviso}`, fuentes: F } : null;
    if (t) { if (!x[t]) return null; const c = D.como(t, x, v), mv = l === 'frances' && FD.includes(v) && !refl && /pass|plus/.test(t) ? '<p>Si lleva complemento directo, va con <i>avoir</i>: <i>j\'ai ' + esc(x.pp) + ' la valise</i>.</p>' : ''; return { h: `<p><b>${esc(inf)}</b>, ${t}:</p>${tabla(l, v, t, x)}${c ? `<p>${cur(c)}</p>` : ''}${/^(?:sortir|monter|descendre|rentrer)$/.test(v) ? mv : ''}${l === 'italiano' && /pros/.test(t) && !refl && /^(?:aumentare|diminuire|migliorare|cambiare|passare|finire|cominciare)$/.test(v) ? `<p>Sin complemento directo va con <i>essere</i>: <i>${{ aumentare: 'i prezzi sono aumentati', diminuire: 'i prezzi sono diminuiti', migliorare: 'il tempo è migliorato', cambiare: 'tutto è cambiato', passare: 'il tempo è passato', finire: 'il film è finito', cominciare: 'il film è cominciato' }[v]}</i>.</p>` : ''}${aviso}`, fuentes: F }; }
    const P = D.princ, PR = x[P[0]].map(y => (y === '-' ? null : parte(y)[1].replace(/^j'$/, 'je'))), fila = i => `<tr><th>${esc(PR[i])}</th>${P.map(k => `<td>${esc(x[k][i] === '-' ? '' : parte(x[k][i])[2])}</td>`).join('')}</tr>`, mas = Object.keys(x).filter(k => Array.isArray(x[k]) && !P.includes(k)).slice(0, 5); return { h: `<p><b>${esc(inf)}</b>, en ${D.n}${x.irr === 1 ? ', irregular' : ''}. Participio: <b>${esc(x.pp)}</b>.</p><div class="tw"><table class="t"><thead><tr><th></th>${P.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${[0, 1, 2, 3, 4, 5].filter(i => PR[i]).map(fila).join('')}</tbody></table></div><p>También puedes pedirme: ${mas.map(k => `<i>${k}</i>`).join(', ')}.</p>${aviso}`, fuentes: F };
  }

  function responde(q, n, H) {
    if (q.length > 110) return null; const lg = Object.keys(LG).find(l => LG[l].test(n)); if (/latin|griego|ingles|english|catalan|gallego|euskera|valenciano/.test(n)) return null; let s = llano(q.replace(/(?<!\p{L})p[ôo]r(?!\p{L})(?=\s*$|\s+(?:en|no|em)\s)/iu, 'poor')).replace(/[«»"“”¿?¡!.,;:()]/g, ' ').replace(/\b[ld]'(?=[a-z])/g, ' ').replace(/\s+/g, ' ').trim();
    // «de qué verbo es allait», «qué tiempo es ging»
    let m = s.match(/^(?:(?:de )?que (?:tiempo|forma|verbo|tiempo verbal|forma verbal)(?: y (?:que )?(?:persona|tiempo|verbo))?(?: verbal)? es|(?:en )?que tiempo (?:esta|va)|identifica|que es) (?:el verbo |la forma |la palabra )?((?:je |j'|tu |il |elle |on |nous |vous |ils |elles |ich |du |er |sie |es |wir |ihr |io |lui |lei |noi |voi |loro |eu |ele |ela |eles |elas )?)([a-z']+)(?: en (?:frances|aleman|italiano|portugues))?$/); if (m) { const pr = m[1].trim(), PL = { je: 'frances', "j'": 'frances', il: 'frances', elle: 'frances', on: 'frances', nous: 'frances', vous: 'frances', ils: 'frances', elles: 'frances', ich: 'aleman', du: 'aleman', er: 'aleman', wir: 'aleman', ihr: 'aleman', io: 'italiano', lui: 'italiano', lei: 'italiano', noi: 'italiano', voi: 'italiano', loro: 'italiano', eu: 'portugues', ele: 'portugues', ela: 'portugues', eles: 'portugues', elas: 'portugues' }[pr], ls = lg ? [lg] : PL ? [PL] : /^que es /.test(s) ? [] : Object.keys(L), R = ls.map(l => [l, formas(l).get(m[2])]).filter(x => x[1]); if (!R.length || (R.length > 1 && !lg)) return null; const [l, H] = R[0], NP = { frances: PF, aleman: PA, italiano: PI, portugues: PU }[l], por = {}; for (const [v, t, i] of H) ((por[v] = por[v] || {})[t] = por[v][t] || []).push(i); return { h: Object.entries(por).slice(0, 3).map(([v, T]) => `<p><b>${esc(m[2])}</b> es de <b>${esc(v)}</b>, en ${L[l].n}:</p><ul>${Object.entries(T).map(([t, I]) => `<li>${t === 'pp' ? 'participio' : `${t}: ${I.map(i => `<i>${NP[i]}</i>`).join(', ')}`}</li>`).join('')}</ul>`).join(''), fuentes: [{ t: `${L[l].m}: gramática de los verbos`, u: `#/m/${l}/${L[l].d}` }] }; }
    if (/\b(?:diferencia|cuando|por que|para que|como se (?:forma|usa|hace)|ejemplos?|que verbos|lista|irregulares|regla|si (?!coniug)|con (?:etre|sein|haben|avoir|essere|avere)|frase|traduce|significa|complet\w*)\b/.test(s)) return null;
    // se quita lo que no es el verbo; si queda algo más, no era esto
    let refl = 0; const L1 = lg ? [lg] : Object.keys(L), tie = l => Object.entries(L[l].T).find(([, r]) => r.test(s)), limpia = s.replace(/\b(?:plus[- ]que[- ]parfait|passe compose|futur proche|futur simple|participe passe|passato prossimo|trapassato prossimo|partizip (?:ii|2)|konjunktiv (?:ii|2)|futur (?:i|1)|mais[- ]que[- ]perfeito(?: composto)?|preterito (?:im)?perfeito(?: composto)?|preterito (?:im|pluscuam)?perfecto(?: compuesto| simple)?|pluscuamperfecto|infinitivo (?:pessoal|personal|flexionado))\b/g, ' ').replace(/\b(?:imparfait|imperfecto|imperfeito|imperfetto|futuro?|conditionnel|condicional|condizionale|sub[j]onctif|subjuntivo|conjuntivo|congiuntivo|konjunktiv|imperatif|imperativo?|participio|partizip|gerondif|gerundio|presente?|prasens|praesens|perfekt|perfecto|prateritum|praeteritum|plusquamperfekt|preterito|imperfekt|pasado|passe|passato|proximo|cercano|indicativo|indicatif|simple|conjugaison|konjugation|coniugazione|conjugacao)\b/g, ' ').replace(/\b(?:conjug\w*|konjug\w*|coniuga\w*|verbo?s?|verbe|tiempos?|formas?|todas?|todos|tabla|completa|dime|dame|quiero|necesito|haz\w*|pon\w*|escribe|cual|si(?= coniug)|como|comment|on|faut|peut|quelle?|est|wie|man|wird|come|es|son|el|la|los|las|un|del?|du|des|di|do|da|von|vom|en|in|im|le|der|das|a|au|al|y|por|favor|personas?|frances|francais|aleman|deutsch|auf|italiano|portugues|em|no|na|ao|que|se conjuga|me)\b/g, ' ').replace(/\s+/g, ' ').trim();
    if (/^(?:se |s'|sich )/.test(limpia)) { refl = 1; } let w = limpia.replace(/^(?:se |s'|sich )/, '').trim(); if (w === 'poor') w = 'por'; if (!/^[a-z]{2,16}$/.test(w)) return null; const pide = /conjug|konjug|coniug|\bverbo?\b|\bverbe\b|\bformas?\b|tiempos/.test(s); if (!L1.some(tie) && !pide && !lg) return null; if (/si$/.test(w) && /(?:ar|er|ir)si$/.test(w)) { refl = 1; w = w.replace(/si$/, 'e'); }
    let C = (ind()[w] || []).filter(([l]) => !lg || l === lg); if (!C.length && lg && ({ frances: /(?:er|ir|re)$/, aleman: /[a-z]{2}(?:en|ern|eln)$/, italiano: /(?:are|ere|ire)$/, portugues: /[aei]r$/ })[lg].test(w) && w.length > 3) { const o = llano(q).split(/[^a-z']+/).indexOf(w), crudo = q.toLowerCase().split(/[^\p{L}']+/u).filter(Boolean).find(z => llano(z) === w) || w; C = [[lg, crudo]]; if (o < 0) return null; }
    if (!C.length) return null; const propio = l => { const P = { frances: /passe|parfait|\bfutur\b|conditionnel|subjonctif|imperatif|participe|gerondif|\bpresent\b|conjug(?:uer|aison)/, aleman: /perfekt|prateritum|praeteritum|konjunktiv|partizip|pra(?:e)?sens|imperfekt|konjug/, italiano: /passato|imperfetto|condizionale|congiuntivo|coniug/, portugues: /perfeito|conjuntivo|pessoal|conjugacao/ }; return P[l].test(s) || (l === 'portugues' && /particípio|gerúndio/i.test(q)); };
    if (!lg) { const y = C.filter(([l]) => propio(l)); if (y.length) C = y; else if (Object.keys(L).some(propio)) return null; else { const mi = (H && H.mias) || [], una = L[mi[0]] ? [mi[0]] : mi[0] === 'lengua' ? [] : [...new Set(mi)].filter(x => L[x]), z = una.length === 1 ? C.filter(([l]) => l === una[0]) : []; if (z.length) C = z; else if (CAS.test(w)) return null; else if (C.length > 1) C = C.slice(0, 1); } } const [l, v] = C[0], t = tie(l); return sale(l, v, t ? t[0] : null, refl);
  }
  const API = { responde, tiempos: (l, v, r) => L[l].f(v, r), dic: l => [...new Set(L[l].dic())], formas }; if (typeof module !== 'undefined' && module.exports) module.exports = API; raiz.VERBOS = API;
})(typeof window !== 'undefined' ? window : globalThis);
