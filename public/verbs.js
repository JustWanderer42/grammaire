// French conjugation engine: rules for -er, -ir (finir) and -re verbs, plus per-verb data for irregular ones.
// A raw form is a string; alternatives are separated by "|" (e.g. "paie|paye").

export const PERSONS = ["je", "tu", "il/elle", "nous", "vous", "ils/elles"];
export const IMP_PERSONS = [null, "tu", null, "nous", "vous", null];
const REFL = ["me", "te", "se", "nous", "vous", "se"];
export const VOWEL = /^[aeiouyhéèêëàâîïôûœ]/i;

// Joins words, eliding me/te/se/le/la/je/ne/de/que before a vowel or mute h: "me" + "appelle" → "m'appelle".
export function join(words) {
  const ws = words.filter(Boolean);
  let out = "";
  ws.forEach((w, i) => {
    const nx = ws[i + 1];
    if (nx && /^(me|te|se|le|la|je|ne|de|que)$/.test(w) && VOWEL.test(nx)) out += w.slice(0, -1) + "'";
    else out += w + (nx ? " " : "");
  });
  return out;
}

export const TENSES = [
  { id: "pres", name: "Présent", mood: "Indicatif",
    info: "<b>-er</b>: stem + <b>-e, -es, -e, -ons, -ez, -ent</b> (<i>je parle, nous parlons</i>). <b>-ir</b> like <i>finir</i>: <b>-is, -is, -it, -issons, -issez, -issent</b>. <b>-re</b> like <i>vendre</i>: <b>-s, -s, –, -ons, -ez, -ent</b> (<i>il vend</i>).<br>The <b>-ent</b> of <i>ils parlent</i> is silent.<br>Spelling changes keep the sound: <i>nous mangeons, nous commençons</i>; <i>j'achète, je préfère, j'appelle, je jette, je paie</i>.<br>The big irregulars: <i>être, avoir, aller, faire, dire, pouvoir, vouloir, savoir, venir, prendre…</i><br>Use: now, habits, general truths, and with <b>depuis</b> for something still going on (<i>J'habite ici depuis 2019</i>)." },
  { id: "pc", name: "Passé composé", mood: "Indicatif", compound: "pres",
    info: "<b>avoir/être</b> (présent) + <b>participe passé</b>.<br><b>être</b> for all reflexive verbs and the “house” verbs of movement and change of state: <i>aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, devenir, revenir, rentrer, retourner, passer</i>. Everything else takes <b>avoir</b>.<br>With <b>être</b> the participle agrees with the subject: <i>elle est partie, ils sont venus</i>.<br>Use: completed actions and events in the past – the everyday spoken past." },
  { id: "impf", name: "Imparfait", mood: "Indicatif",
    info: "Stem of <b>nous</b> in the présent (minus -ons) + <b>-ais, -ais, -ait, -ions, -iez, -aient</b>: <i>nous finissons → je finissais, nous prenons → je prenais</i>. Only exception: <b>être → j'étais</b>.<br>Use: background and description (<i>il faisait beau</i>), habits in the past (<i>le dimanche, on allait chez ma grand-mère</i>), an action in progress interrupted by the passé composé (<i>je dormais quand tu as appelé</i>)." },
  { id: "pqp", name: "Plus-que-parfait", mood: "Indicatif", compound: "impf",
    info: "<b>avais/étais</b> + participe passé.<br>Use: a past before another past: <i>Quand je suis arrivé, le train était déjà parti.</i> Also after <b>si</b> for unreal past conditions: <i>Si j'avais su…</i>" },
  { id: "ps", name: "Passé simple", mood: "Indicatif",
    info: "Literary past, used in novels, fairy tales and history – rarely spoken. Mostly needed in the <b>il</b> and <b>ils</b> forms.<br><b>-er</b>: <b>-ai, -as, -a, -âmes, -âtes, -èrent</b> (<i>il parla, ils parlèrent</i>). <b>-ir/-re</b>: <b>-is, -is, -it, -îmes, -îtes, -irent</b> (<i>il finit, il vendit, il prit</i>). Many irregulars in <b>-us</b> (<i>il fut, il eut, il put, il voulut, il lut</i>) and <b>venir/tenir</b>: <i>il vint, il tint</i>." },
  { id: "fut", name: "Futur simple", mood: "Indicatif",
    info: "<b>Infinitive</b> (-re verbs drop the e) + <b>-ai, -as, -a, -ons, -ez, -ont</b>: <i>je parlerai, je finirai, je prendrai</i>.<br>Irregular stems: <i>être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, voir → verr-, pouvoir → pourr-, vouloir → voudr-, savoir → saur-, devoir → devr-, falloir → faudr-, envoyer → enverr-, courir → courr-, mourir → mourr-</i>.<br>Use: predictions, promises, and after <b>quand</b> when the future is meant (<i>Quand tu viendras, on mangera</i>). In speech <b>aller + infinitive</b> is common for the near future." },
  { id: "fa", name: "Futur antérieur", mood: "Indicatif", compound: "fut",
    info: "<b>aurai/serai</b> + participe passé.<br>Use: done before a moment in the future: <i>Quand tu arriveras, j'aurai fini.</i> Also a guess about the past: <i>Il aura raté son train.</i>" },
  { id: "cond", name: "Conditionnel présent", mood: "Conditionnel",
    info: "<b>Future stem</b> + <b>imparfait endings</b> (-ais, -ais, -ait, -ions, -iez, -aient): <i>je parlerais, je serais, j'aurais, j'irais, je ferais, je pourrais, je voudrais</i>.<br>Use: politeness (<i>Je voudrais un café. Pourriez-vous…?</i>), wishes, advice (<i>Tu devrais…</i>), unreal conditions after <b>si + imparfait</b> (<i>Si j'avais le temps, je viendrais</i>), and unconfirmed news." },
  { id: "condp", name: "Conditionnel passé", mood: "Conditionnel", compound: "cond",
    info: "<b>aurais/serais</b> + participe passé.<br>Use: unreal past – regrets and missed chances, after <b>si + plus-que-parfait</b>: <i>Si j'avais su, je serais venu.</i> With devoir/pouvoir: <i>Tu aurais dû me le dire.</i>" },
  { id: "subj", name: "Subjonctif présent", mood: "Subjonctif",
    info: "Stem of <b>ils</b> in the présent (minus -ent) + <b>-e, -es, -e, -ions, -iez, -ent</b>: <i>ils finissent → que je finisse, ils prennent → que je prenne</i>. <b>nous/vous</b> look like the imparfait: <i>que nous prenions</i>.<br>Irregular: <i>être (sois), avoir (aie), aller (aille), faire (fasse), pouvoir (puisse), savoir (sache), vouloir (veuille)</i>.<br>Use after <b>que</b> with necessity (<i>il faut que</i>), wishes and will (<i>je veux que</i>), feelings (<i>je suis content que</i>), doubt (<i>je doute que</i>) and some conjunctions (<i>bien que, pour que, avant que</i>)." },
  { id: "subjp", name: "Subjonctif passé", mood: "Subjonctif", compound: "subj",
    info: "<b>aie/sois</b> (subjonctif) + participe passé.<br>Use: the same triggers as the subjonctif présent, for something already done: <i>Je suis content que tu sois venu. Je doute qu'il ait compris.</i>" },
  { id: "imp", name: "Impératif", mood: "Impératif",
    info: "The <b>tu, nous, vous</b> forms of the présent without the pronoun. <b>-er</b> verbs (and <i>aller, ouvrir, offrir</i>) drop the <b>s</b> of tu: <i>parle !, va !, ouvre !</i> – but keep it before <i>y/en</i>: <i>vas-y !, manges-en !</i><br>Irregular: <i>être → sois, soyons, soyez</i>; <i>avoir → aie, ayons, ayez</i>; <i>savoir → sache…</i>; <i>vouloir → veuillez</i>.<br>Reflexive: <i>lève-toi !, levons-nous !, levez-vous !</i> – negative: <i>ne te lève pas !</i>" },
  { id: "pp", name: "Participe passé", mood: "Formes nominales", single: true,
    info: "<b>-er → -é</b> (<i>parlé</i>), <b>-ir → -i</b> (<i>fini, parti</i>), <b>-re → -u</b> (<i>vendu</i>).<br>Irregular: <i>été, eu, fait, dit, pris, mis, écrit, ouvert, offert, mort, né, venu, tenu, vu, su, pu, voulu, dû, cru, bu, lu, connu, vécu, reçu, couru, suivi, ri, conduit, assis</i>.<br>Agreement: with <b>être</b> it agrees with the subject; with <b>avoir</b> only with a direct object placed <b>before</b> it: <i>les lettres que j'ai écrites, je les ai écrites</i>." },
];
export const TENSE = Object.fromEntries(TENSES.map(t => [t.id, t]));
export const LEARN_ORDER = ["pres", "pc", "pp", "impf", "fut", "imp", "cond", "subj", "pqp", "condp", "fa", "subjp", "ps"];
const COMPOUND = { pc: "pres", pqp: "impf", fa: "fut", condp: "cond", subjp: "subj" };

// i: infinitive  en: meaning  aux: a (avoir) | e (être) | ae (avoir, also être) | ea (être, also avoir)
// pres: 6 forms ("-" = none)  impf: imparfait stem  ps: passé simple je-form  fut: future stem
// subj: subjonctif je-form  subjAll: that stem for nous/vous too  subj6: all six forms  pp: participle
// imp: "tu nous vous"  noImp  g2: -ir like finir  dbl: appelle/jette  only3: impersonal (il faut)
// refl: reflexive (i = "se …", base = verb without se)  pfx + base: prefixed verb (comprendre = com + prendre)
// hidden: helper verb not listed
const D = [
  { i: "être", en: "to be", pres: "suis es est sommes êtes sont", impf: "ét", ps: "fus", fut: "ser", subj6: "sois sois soit soyons soyez soient", pp: "été", imp: "sois soyons soyez" },
  { i: "avoir", en: "to have", pres: "ai as a avons avez ont", ps: "eus", fut: "aur", subj6: "aie aies ait ayons ayez aient", pp: "eu", imp: "aie ayons ayez" },
  { i: "faire", en: "to do, make", pres: "fais fais fait faisons faites font", ps: "fis", fut: "fer", subj: "fasse", subjAll: 1, pp: "fait" },
  { i: "dire", en: "to say, tell", pres: "dis dis dit disons dites disent", ps: "dis", pp: "dit" },
  { i: "pouvoir", en: "can, to be able to", pres: "peux peux peut pouvons pouvez peuvent", ps: "pus", fut: "pourr", subj: "puisse", subjAll: 1, pp: "pu", noImp: 1 },
  { i: "aller", en: "to go", aux: "e", pres: "vais vas va allons allez vont", ps: "allai", fut: "ir", subj: "aille", pp: "allé" },
  { i: "voir", en: "to see", pres: "vois vois voit voyons voyez voient", ps: "vis", fut: "verr", pp: "vu" },
  { i: "savoir", en: "to know (a fact), know how to", pres: "sais sais sait savons savez savent", ps: "sus", fut: "saur", subj: "sache", subjAll: 1, pp: "su", imp: "sache sachons sachez" },
  { i: "vouloir", en: "to want", pres: "veux veux veut voulons voulez veulent", ps: "voulus", fut: "voudr", subj: "veuille", pp: "voulu", imp: "veuille veuillons veuillez" },
  { i: "venir", en: "to come", aux: "e", pres: "viens viens vient venons venez viennent", ps: "vins", fut: "viendr", pp: "venu" },
  { i: "falloir", en: "to be necessary (il faut)", only3: 1, pres: "- - faut - - -", impf: "fall", ps: "fallus", fut: "faudr", subj: "faille", pp: "fallu" },
  { i: "devoir", en: "must, to have to; to owe", pres: "dois dois doit devons devez doivent", ps: "dus", fut: "devr", pp: "dû", noImp: 1 },
  { i: "croire", en: "to believe, think", pres: "crois crois croit croyons croyez croient", ps: "crus", pp: "cru" },
  { i: "trouver", en: "to find" },
  { i: "donner", en: "to give" },
  { i: "prendre", en: "to take", pres: "prends prends prend prenons prenez prennent", ps: "pris", pp: "pris" },
  { i: "parler", en: "to speak, talk" },
  { i: "aimer", en: "to love, like" },
  { i: "passer", en: "to pass; to spend (time); to drop by", aux: "ae" },
  { i: "mettre", en: "to put; to put on", pres: "mets mets met mettons mettez mettent", ps: "mis", pp: "mis" },
  { i: "demander", en: "to ask" },
  { i: "tenir", en: "to hold", pres: "tiens tiens tient tenons tenez tiennent", ps: "tins", fut: "tiendr", pp: "tenu" },
  { i: "sembler", en: "to seem" },
  { i: "laisser", en: "to leave, let" },
  { i: "rester", en: "to stay, remain", aux: "e" },
  { i: "penser", en: "to think" },
  { i: "entendre", en: "to hear" },
  { i: "regarder", en: "to look at, watch" },
  { i: "répondre", en: "to answer" },
  { i: "rendre", en: "to give back; to make (+ adjective)" },
  { i: "connaître", en: "to know (a person, place)", pres: "connais connais connaît connaissons connaissez connaissent", ps: "connus", pp: "connu" },
  { i: "arriver", en: "to arrive; to happen", aux: "e" },
  { i: "sentir", en: "to feel; to smell", pres: "sens sens sent sentons sentez sentent", ps: "sentis", pp: "senti" },
  { i: "attendre", en: "to wait (for)" },
  { i: "vivre", en: "to live", pres: "vis vis vit vivons vivez vivent", ps: "vécus", pp: "vécu" },
  { i: "chercher", en: "to look for" },
  { i: "sortir", en: "to go out", aux: "ea", pres: "sors sors sort sortons sortez sortent", ps: "sortis", pp: "sorti" },
  { i: "comprendre", en: "to understand", pfx: "com", base: "prendre" },
  { i: "porter", en: "to carry; to wear" },
  { i: "entrer", en: "to enter, go in", aux: "e" },
  { i: "devenir", en: "to become", aux: "e", pfx: "de", base: "venir" },
  { i: "revenir", en: "to come back", aux: "e", pfx: "re", base: "venir" },
  { i: "écrire", en: "to write", pres: "écris écris écrit écrivons écrivez écrivent", ps: "écrivis", pp: "écrit" },
  { i: "appeler", en: "to call", dbl: 1 },
  { i: "tomber", en: "to fall", aux: "e" },
  { i: "commencer", en: "to begin, start" },
  { i: "suivre", en: "to follow", pres: "suis suis suit suivons suivez suivent", ps: "suivis", pp: "suivi" },
  { i: "montrer", en: "to show" },
  { i: "partir", en: "to leave", aux: "e", pres: "pars pars part partons partez partent", ps: "partis", pp: "parti" },
  { i: "mourir", en: "to die", aux: "e", pres: "meurs meurs meurt mourons mourez meurent", ps: "mourus", fut: "mourr", pp: "mort" },
  { i: "ouvrir", en: "to open", pres: "ouvre ouvres ouvre ouvrons ouvrez ouvrent", ps: "ouvris", pp: "ouvert" },
  { i: "lire", en: "to read", pres: "lis lis lit lisons lisez lisent", ps: "lus", pp: "lu" },
  { i: "servir", en: "to serve", pres: "sers sers sert servons servez servent", ps: "servis", pp: "servi" },
  { i: "jouer", en: "to play" },
  { i: "recevoir", en: "to receive", pres: "reçois reçois reçoit recevons recevez reçoivent", ps: "reçus", fut: "recevr", pp: "reçu" },
  { i: "perdre", en: "to lose" },
  { i: "permettre", en: "to allow", pfx: "per", base: "mettre" },
  { i: "apprendre", en: "to learn; to teach", pfx: "ap", base: "prendre" },
  { i: "changer", en: "to change" },
  { i: "essayer", en: "to try" },
  { i: "payer", en: "to pay" },
  { i: "envoyer", en: "to send", fut: "enverr" },
  { i: "manger", en: "to eat" },
  { i: "acheter", en: "to buy" },
  { i: "préférer", en: "to prefer" },
  { i: "finir", en: "to finish", g2: 1 },
  { i: "choisir", en: "to choose", g2: 1 },
  { i: "réussir", en: "to succeed; to pass (an exam)", g2: 1 },
  { i: "boire", en: "to drink", pres: "bois bois boit buvons buvez boivent", ps: "bus", pp: "bu" },
  { i: "courir", en: "to run", pres: "cours cours court courons courez courent", ps: "courus", fut: "courr", pp: "couru" },
  { i: "dormir", en: "to sleep", pres: "dors dors dort dormons dormez dorment", ps: "dormis", pp: "dormi" },
  { i: "offrir", en: "to offer, give (a present)", pres: "offre offres offre offrons offrez offrent", ps: "offris", pp: "offert" },
  { i: "conduire", en: "to drive", pres: "conduis conduis conduit conduisons conduisez conduisent", ps: "conduisis", pp: "conduit" },
  { i: "plaire", en: "to please (ça me plaît = I like it)", pres: "plais plais plaît plaisons plaisez plaisent", ps: "plus", pp: "plu" },
  { i: "rire", en: "to laugh", pres: "ris ris rit rions riez rient", ps: "ris", pp: "ri" },
  { i: "naître", en: "to be born", aux: "e", pres: "nais nais naît naissons naissez naissent", ps: "naquis", pp: "né" },
  { i: "travailler", en: "to work" },
  { i: "habiter", en: "to live (reside)" },
  { i: "écouter", en: "to listen (to)" },
  { i: "aider", en: "to help" },
  { i: "oublier", en: "to forget" },
  { i: "monter", en: "to go up, get in", aux: "ea" },
  { i: "descendre", en: "to go down, get off", aux: "ea" },
  { i: "rentrer", en: "to go home, come back", aux: "e" },
  { i: "retourner", en: "to go back, return", aux: "e" },
  { i: "vendre", en: "to sell" },
  { i: "rencontrer", en: "to meet" },
  { i: "utiliser", en: "to use" },
  { i: "expliquer", en: "to explain" },
  { i: "raconter", en: "to tell (a story)" },
  { i: "préparer", en: "to prepare" },
  { i: "visiter", en: "to visit (a place)" },
  { i: "voyager", en: "to travel" },
  { i: "apporter", en: "to bring" },
  { i: "prêter", en: "to lend" },
  { i: "jeter", en: "to throw (away)", dbl: 1 },
  { i: "espérer", en: "to hope" },
  { i: "répéter", en: "to repeat" },
  { i: "nettoyer", en: "to clean" },
  { i: "grandir", en: "to grow (up)", g2: 1 },
  { i: "remplir", en: "to fill (in)", g2: 1 },
  { i: "réfléchir", en: "to think, reflect", g2: 1 },
  { i: "construire", en: "to build", pres: "construis construis construit construisons construisez construisent", ps: "construisis", pp: "construit" },
  { i: "traduire", en: "to translate", pres: "traduis traduis traduit traduisons traduisez traduisent", ps: "traduisis", pp: "traduit" },
  { i: "craindre", en: "to fear", pres: "crains crains craint craignons craignez craignent", ps: "craignis", pp: "craint" },
  { i: "éteindre", en: "to switch off", pres: "éteins éteins éteint éteignons éteignez éteignent", ps: "éteignis", pp: "éteint" },
  { i: "mentir", en: "to lie (tell lies)", pres: "mens mens ment mentons mentez mentent", ps: "mentis", pp: "menti" },
  { i: "obtenir", en: "to obtain, get", pfx: "ob", base: "tenir" },
  { i: "reconnaître", en: "to recognise", pfx: "re", base: "connaître" },
  { i: "décrire", en: "to describe", pfx: "d", base: "écrire" },
  { i: "promettre", en: "to promise", pfx: "pro", base: "mettre" },
  { i: "pleuvoir", en: "to rain", only3: 1, pres: "- - pleut - - -", impf: "pleuv", ps: "plus", fut: "pleuvr", subj: "pleuve", pp: "plu" },
  { i: "se lever", en: "to get up", refl: 1, base: "lever" },
  { i: "s'appeler", en: "to be called", refl: 1, base: "appeler" },
  { i: "se souvenir", en: "to remember (de)", refl: 1, base: "souvenir" },
  { i: "s'asseoir", en: "to sit down", refl: 1, base: "asseoir" },
  { i: "se coucher", en: "to go to bed", refl: 1, base: "coucher" },
  { i: "se réveiller", en: "to wake up", refl: 1, base: "réveiller" },
  { i: "s'habiller", en: "to get dressed", refl: 1, base: "habiller" },
  { i: "se laver", en: "to wash (oneself)", refl: 1, base: "laver" },
  { i: "se promener", en: "to go for a walk", refl: 1, base: "promener" },
  { i: "se dépêcher", en: "to hurry", refl: 1, base: "dépêcher" },
  { i: "s'amuser", en: "to have fun", refl: 1, base: "amuser" },
  { i: "s'occuper", en: "to take care (de), deal with", refl: 1, base: "occuper" },
  { i: "s'inquiéter", en: "to worry", refl: 1, base: "inquiéter" },
  { i: "se tromper", en: "to be wrong, make a mistake", refl: 1, base: "tromper" },
  { i: "se reposer", en: "to rest", refl: 1, base: "reposer" },
  { i: "s'ennuyer", en: "to be bored", refl: 1, base: "ennuyer" },
  { i: "se taire", en: "to be quiet", refl: 1, base: "taire" },
  { i: "souvenir", pfx: "sou", base: "venir", hidden: 1 },
  { i: "asseoir", pres: "assieds assieds assied asseyons asseyez asseyent", ps: "assis", fut: "assiér", subj: "asseye", pp: "assis", hidden: 1 },
  { i: "taire", pres: "tais tais tait taisons taisez taisent", ps: "tus", pp: "tu", hidden: 1 },
];
const DEF = Object.fromEntries(D.map(d => [d.i, d]));
const defOf = inf => DEF[inf] || { i: inf };

// ───────── building blocks
const P6 = [0, 1, 2, 3, 4, 5];
const ax = (stem, end) => stem.split("|").map(s => s + end).join("|");
const first = s => s.split("|")[0];
const iSt = s => s.split("|").map(x => x.replace(/ge$/, "g").replace(/ç$/, "c")).join("|"); // before -i: mange → mang, commenç → commenc
const IMPF = ["ais", "ais", "ait", "ions", "iez", "aient"];
const FUT = ["ai", "as", "a", "ons", "ez", "ont"];

function psForms(ps) {
  return P6.map(p => ps.split("|").map(x => {
    if (/ai$/.test(x)) { const s = x.slice(0, -2); return p === 5 ? iSt(s) + "èrent" : s + ["ai", "as", "a", "âmes", "âtes"][p]; }
    if (/ins$/.test(x)) { const s = x.slice(0, -3); return s + ["ins", "ins", "int", "înmes", "întes", "inrent"][p]; }
    const s = x.slice(0, -2), v = x.slice(-2, -1), c = v === "i" ? "î" : "û";
    return s + [v + "s", v + "s", v + "t", c + "mes", c + "tes", v + "rent"][p];
  }).join("|"));
}

// Finite forms of a plain verb. plain = ignore per-verb data and spelling changes (the "regular guess").
function raw(v, plain = false) {
  const inf = v.i, d = plain ? {} : v, r = {};
  let fut, impfA, impfI;
  if (/er$/.test(inf) && !d.pres) {
    const st = inf.slice(0, -2);
    let boot = st, soft = st;
    fut = inf;
    if (!plain) {
      soft = st.replace(/c$/, "ç").replace(/g$/, "ge");
      if (/yer$/.test(inf)) { const i = st.slice(0, -1) + "i"; const ay = /ayer$/.test(inf); boot = ay ? `${i}|${st}` : i; fut = ay ? `${i}er|${inf}` : i + "er"; }
      else if (v.dbl) { boot = st + st.slice(-1); fut = boot + "er"; }
      else if (/e[^aeiouyéèêh]$/.test(st)) { boot = st.replace(/e(.)$/, "è$1"); fut = boot + "er"; }
      else if (/é[^aeiouyéèê]+$/.test(st)) { boot = st.replace(/é([^aeiouyéèê]+)$/, "è$1"); fut = `${inf}|${boot}er`; }
      if (v.fut) fut = v.fut;
    }
    r.pres = [ax(boot, "e"), ax(boot, "es"), ax(boot, "e"), soft + "ons", st + "ez", ax(boot, "ent")];
    impfA = soft; impfI = st;
    r.ps = psForms(soft + "ai");
    r.subj = [ax(boot, "e"), ax(boot, "es"), ax(boot, "e"), st + "ions", st + "iez", ax(boot, "ent")];
    r.imp = [null, ax(boot, "e"), null, soft + "ons", st + "ez", null];
    r.pp = st + "é";
  } else {
    const st = inf.slice(0, -2), re = /re$/.test(inf);
    const g2 = !re && (plain || d.g2);
    r.pres = d.pres ? d.pres.split(" ").map(x => (x === "-" ? null : x))
      : g2 || !re ? [st + "is", st + "is", st + "it", st + "issons", st + "issez", st + "issent"]
      : [st + "s", st + "s", st, st + "ons", st + "ez", st + "ent"];
    impfA = d.impf || first(r.pres[3]).slice(0, -3);
    impfI = iSt(impfA);
    r.ps = psForms(d.ps || st + "is");
    fut = d.fut || (re ? inf.slice(0, -1) : inf);
    if (d.subj6) r.subj = d.subj6.split(" ");
    else {
      const sing = (d.subj || first(r.pres[5]).replace(/ent$/, "e")).slice(0, -1);
      const pl = d.subjAll ? sing : impfI;
      r.subj = [sing + "e", sing + "es", sing + "e", pl + "ions", pl + "iez", sing + "ent"];
    }
    r.pp = d.pp || st + (re ? "u" : "i");
    if (d.imp) { const [a, b, c] = d.imp.split(" "); r.imp = [null, a, null, b, c, null]; }
    else if (!d.noImp && r.pres[1]) r.imp = [null, r.pres[1].split("|").map(x => (/[ae]s$/.test(x) ? x.slice(0, -1) : x)).join("|"), null, r.pres[3], r.pres[4], null];
    else r.imp = null;
  }
  r.impf = P6.map(p => ax(p === 3 || p === 4 ? impfI : impfA, IMPF[p]));
  r.fut = P6.map(p => ax(fut, FUT[p]));
  r.cond = P6.map(p => ax(fut, IMPF[p]));
  if (d.only3) {
    for (const t of ["pres", "impf", "ps", "fut", "cond", "subj"]) r[t] = r[t].map((f, p) => (p === 2 ? f : null));
    r.imp = null;
  }
  return r;
}

const prefixed = (r, pfx) => {
  const f = s => (s == null ? s : s.split("|").map(x => pfx + x).join("|"));
  const out = { pp: f(r.pp), imp: r.imp ? r.imp.map(f) : null };
  for (const t of ["pres", "impf", "ps", "fut", "cond", "subj"]) out[t] = r[t].map(f);
  return out;
};
function rawOf(inf) {
  const v = defOf(inf);
  if (v.base) { const r = rawOf(v.base); return v.pfx ? prefixed(r, v.pfx) : r; }
  return raw(v);
}
const plainBase = inf => { const v = defOf(inf); return v.refl ? v.base : inf; };
const regRaw = inf => raw({ i: plainBase(inf) }, true);

const AUXR = {};
const auxRaw = k => AUXR[k] || (AUXR[k] = raw(DEF[k === "a" ? "avoir" : "être"]));

// participle agreement with être: allé(e), allé(e)s, allé(e)(s)
function agree(pp, p) {
  const s = /[sx]$/.test(pp);
  const mpl = s ? pp : pp + "s";
  if (p < 3) return { a: [pp, pp + "e"], d: pp + "(e)" };
  if (p === 4) return { a: [pp, pp + "e", mpl, pp + "es"], d: pp + "(e)(s)" };
  return { a: [mpl, pp + "es"], d: pp + (s ? "(es)" : "(e)s") };
}

const cache = new Map();
export function conjugate(inf) {
  if (cache.has(inf)) return cache.get(inf);
  const v = defOf(inf), r = rawOf(inf), refl = !!v.refl;
  const R = p => (refl ? REFL[p] : "");
  const mk = (a, d) => { const u = [...new Set(a)]; return { a: u, d: d || u.join(" / ") }; };
  const out = {};
  for (const t of ["pres", "impf", "ps", "fut", "cond", "subj"]) {
    out[t] = r[t].map((f, p) => (f == null ? null : mk(f.split("|").map(x => join([R(p), x])))));
  }
  const pp = r.pp;
  const aux = refl ? "e" : v.aux || "a";
  for (const [t, base] of Object.entries(COMPOUND)) {
    out[t] = P6.map(p => {
      if (r.pres[p] == null) return null;
      const a = [], d = [];
      for (const x of aux.split("")) {
        const af = first(auxRaw(x)[base][p]);
        if (x === "a") { const s = join([R(p), af, pp]); a.push(s); d.push(s); }
        else {
          const ag = agree(pp, p), s = join([R(p), af, ag.d]);
          d.push(s); ag.a.forEach(f => a.push(join([R(p), af, f]))); a.push(s);
        }
      }
      return mk(a, d.join(" / "));
    });
  }
  out.imp = r.imp ? r.imp.map((f, p) => (f == null ? null : mk(f.split("|").map(x => (refl ? `${x}-${{ 1: "toi", 3: "nous", 4: "vous" }[p]}` : x))))) : null;
  out.pp = [mk([pp])];
  out.aux = aux;
  cache.set(inf, out);
  return out;
}

// The "wrong regular" forms – good multiple-choice distractors.
export function regularGuess(inf) {
  const v = defOf(inf), refl = !!v.refl, R = p => (refl ? REFL[p] : "");
  const g = regRaw(inf), c = conjugate(inf);
  const out = {};
  for (const t of ["pres", "ps", "fut", "impf"]) out[t] = g[t].map((f, p) => f && c[t][p] && join([R(p), first(f)]));
  out.pp = [g.pp];
  const aux = c.aux;
  const right = first(rawOf(inf).pp);
  out.pc = P6.map(p => c.pc[p] && aux.length === 1 ? (aux === "a" ? join([R(p), first(auxRaw("e").pres[p]), right]) : join([first(auxRaw("a").pres[p]), right])) : null); // wrong auxiliary
  out.pcPP = P6.map(p => c.pc[p] && join([R(p), first(auxRaw(aux[0]).pres[p]), g.pp])); // regular participle
  return out;
}

const regCache = new Map();
export function irregularCells(inf) {
  if (regCache.has(inf)) return regCache.get(inf);
  const mine = rawOf(inf), reg = regRaw(inf);
  const ppIrr = mine.pp !== reg.pp;
  const res = {};
  for (const t of TENSES) {
    if (t.compound) { res[t.id] = P6.map(() => ppIrr); continue; }
    if (t.id === "pp") { res.pp = [ppIrr]; continue; }
    const a = mine[t.id], b = reg[t.id];
    res[t.id] = a ? a.map((s, p) => s != null && (!b || s !== b[p])) : null;
  }
  regCache.set(inf, res);
  return res;
}

export const VERBS = D.filter(d => !d.hidden).map((d, rank) => ({ inf: d.i, en: d.en, rank }));
export const VERB = Object.fromEntries(VERBS.map(v => [v.inf, v]));
export function verbKind(inf) {
  const v = defOf(inf), pb = plainBase(inf), b = defOf(pb);
  const irr = irregularCells(inf);
  const irrTenses = TENSES.filter(t => !t.compound && irr[t.id] && irr[t.id].some(Boolean)).map(t => t.id);
  let type;
  if (/er$/.test(pb) && !b.pres && !b.base) type = !irrTenses.length ? "er" : b.fut ? "irr" : "spell";
  else if (b.g2) type = "ir";
  else if (/re$/.test(pb) && !b.pres && !b.base) type = irrTenses.length ? "irr" : "re";
  else type = "irr";
  return { irregular: type === "irr", type, reflexive: !!v.refl, aux: conjugate(inf).aux, irrTenses };
}
export function personLabel(tense, p, form = "") {
  if (TENSE[tense].single) return "";
  if (tense === "imp") return IMP_PERSONS[p];
  return p === 0 && VOWEL.test(form) ? "j'" : PERSONS[p];
}
export function personsFor(tense, inf) {
  const c = conjugate(inf)[tense];
  if (!c) return [];
  return c.map((f, p) => (f ? p : -1)).filter(p => p >= 0);
}
export const AUX_NAME = { a: "avoir", e: "être", ae: "avoir (also être)", ea: "être (also avoir)" };
