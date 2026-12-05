// Object pronoun builder: verb + direct + indirect object → je le lui donne, donne-le-moi, je la lui ai donnée.
import { conjugate, join, VOWEL } from "./verbs.js";

export const IND = [
  { k: "", lab: "—" },
  { k: "me", lab: "à moi", p: 0, post: "moi" },
  { k: "te", lab: "à toi", p: 1, post: "toi" },
  { k: "lui", lab: "à Paul / à Marie", post: "lui" },
  { k: "nous", lab: "à nous", p: 3, post: "nous" },
  { k: "vous", lab: "à vous", p: 4, post: "vous" },
  { k: "leur", lab: "aux enfants", post: "leur" },
];
// i = index into a verb's objects: [m. sg., f. sg., m. pl., f. pl., partitive]
export const DIR = [
  { k: "", lab: "—" },
  { k: "le", pro: "le", lab: "masc. singular", g: "", i: 0 },
  { k: "la", pro: "la", lab: "fem. singular", g: "e", i: 1 },
  { k: "lesm", pro: "les", lab: "masc. plural", g: "s", i: 2 },
  { k: "lesf", pro: "les", lab: "fem. plural", g: "es", i: 3 },
  { k: "en", pro: "en", lab: "some (du / des…)", g: "", i: 4 },
];
export const FORMS = [
  { k: "pres", lab: "Présent", ex: "je le lui donne", person: true },
  { k: "neg", lab: "Présent négatif", ex: "je ne le lui donne pas", person: true },
  { k: "pc", lab: "Passé composé", ex: "je la lui ai donnée", person: true },
  { k: "pcneg", lab: "Passé composé négatif", ex: "je ne la lui ai pas donnée", person: true },
  { k: "fut", lab: "Futur simple", ex: "je le lui donnerai", person: true },
  { k: "proche", lab: "Futur proche", ex: "je vais le lui donner", person: true },
  { k: "modal", lab: "With vouloir", ex: "je veux le lui donner", person: true },
  { k: "impTu", lab: "Impératif (tu)", ex: "donne-le-lui !" },
  { k: "impVous", lab: "Impératif (vous)", ex: "donnez-le-lui !" },
  { k: "impNous", lab: "Impératif (nous)", ex: "donnons-le-lui !" },
  { k: "impNeg", lab: "Impératif négatif (tu)", ex: "ne le lui donne pas !" },
];
export const SUBJ = ["je", "tu", "il", "nous", "vous", "ils"];
export const PERSON_LAB = ["je", "tu", "il/elle", "nous", "vous", "ils/elles"];

export const OBJECTS = {
  donner: ["le livre", "la clé", "les livres", "les clés", "de l'argent"],
  envoyer: ["le colis", "la lettre", "les documents", "les photos", "des photos"],
  prêter: ["le vélo", "la voiture", "les livres", "les clés", "de l'argent"],
  montrer: ["le chemin", "la maison", "les documents", "les photos", "des photos"],
  dire: ["le secret", "la vérité", "les résultats", "les nouvelles", "des bêtises"],
  expliquer: ["le problème", "la règle", "les exercices", "les règles", "des exemples"],
  rendre: ["le livre", "la monnaie", "les livres", "les clés", "de la monnaie"],
  offrir: ["le cadeau", "la bague", "les gâteaux", "les fleurs", "des fleurs"],
  apporter: ["le café", "la carte", "les journaux", "les boissons", "du café"],
  écrire: ["le message", "la lettre", "les messages", "les cartes", "des lettres"],
  vendre: ["le vélo", "la maison", "les livres", "les chaises", "des légumes"],
  raconter: ["le film", "la blague", "les détails", "les histoires", "des histoires"],
  acheter: ["le pain", "la glace", "les billets", "les fleurs", "du pain"],
  lire: ["le conte", "la lettre", "les contes", "les lettres", "des histoires"],
  demander: ["le prix", "la permission", "les détails", "les clés", "de l'aide"],
};
export const COMBO_VERBS = Object.keys(OBJECTS);

const f1 = f => f.a[0];
// pronouns before the verb: me/te/nous/vous → le/la/les → lui/leur → en
function before(ind, dir) {
  const out = [];
  if (["me", "te", "nous", "vous"].includes(ind.k)) out.push(ind.k);
  if (dir.k && dir.k !== "en") out.push(dir.pro);
  if (ind.k === "lui" || ind.k === "leur") out.push(ind.k);
  if (dir.k === "en") out.push("en");
  return out;
}
// affirmative imperative: verb-le/la/les-moi/lui/nous/leur-en; moi + en → m'en; tu-form adds s before en
function imperative(verb, ind, dir) {
  const parts = [];
  if (dir.k && dir.k !== "en") parts.push(dir.pro);
  if (ind.k) parts.push(dir.k === "en" && (ind.k === "me" || ind.k === "te") ? ind.k[0] + "'" : ind.post);
  if (dir.k === "en") parts.push("en");
  let v = verb;
  if (parts[0] === "en" && /[ae]$/.test(v)) v += "s"; // donnes-en, vas-y
  let s = v;
  parts.forEach((p, i) => { s += (i > 0 && parts[i - 1].endsWith("'") ? "" : "-") + p; });
  return s;
}

export function validFor(formK, indK, p) {
  if (formK === "impTu" || formK === "impNeg") return !["te", "vous"].includes(indK);
  if (formK === "impVous") return !["te", "vous"].includes(indK);
  if (formK === "impNous") return ["", "lui", "leur"].includes(indK);
  const ind = IND.find(x => x.k === indK);
  return !(ind && ind.p === p);
}

// returns { d: display, a: [accepted], parts: explanation } or null
export function combine(inf, indK, dirK, formK, p = 0) {
  const ind = IND.find(x => x.k === indK), dir = DIR.find(x => x.k === dirK);
  if (!ind || !dir || (!ind.k && !dir.k) || !validFor(formK, indK, p)) return null;
  const c = conjugate(inf);
  const pre = before(ind, dir);
  const order = "me/te/nous/vous → le/la/les → lui/leur → en";
  const agreeNote = dir.k && dir.k !== "en" ? ` The direct object ${dir.pro} comes before avoir, so the participle agrees${dir.g ? ": +" + dir.g : ""}.` : dir.k === "en" ? " No agreement with en." : "";
  const pp = f1(c.pp[0]) + (dir.k && dir.k !== "en" ? dir.g : "");
  const AV = ["ai", "as", "a", "avons", "avez", "ont"];
  const ALLER = ["vais", "vas", "va", "allons", "allez", "vont"];
  const VOUL = ["veux", "veux", "veut", "voulons", "voulez", "veulent"];
  const withSubj = words => {
    const full = join([SUBJ[p], ...words]);
    const alts = [full];
    if (p === 2 || p === 5) alts.push(join([p === 2 ? "elle" : "elles", ...words]));
    alts.push(join(words));
    return { d: full, a: alts };
  };
  const res = (o, parts) => ({ ...o, parts });
  switch (formK) {
    case "pres": return res(withSubj([...pre, f1(c.pres[p])]), `${order}, all before the verb.`);
    case "neg": return res(withSubj(["ne", ...pre, f1(c.pres[p]), "pas"]), "ne + pronouns + verb + pas.");
    case "fut": return res(withSubj([...pre, f1(c.fut[p])]), `${order}, all before the verb.`);
    case "pc": return res(withSubj([...pre, AV[p], pp]), `Pronouns go before the auxiliary.${agreeNote}`);
    case "pcneg": return res(withSubj(["ne", ...pre, AV[p], "pas", pp]), `ne + pronouns + auxiliary + pas + participle.${agreeNote}`);
    case "proche": return res(withSubj([ALLER[p], ...pre, inf]), "With aller + infinitive the pronouns go before the infinitive.");
    case "modal": return res(withSubj([VOUL[p], ...pre, inf]), "With vouloir/pouvoir/devoir + infinitive the pronouns go before the infinitive.");
    case "impTu": case "impVous": case "impNous": {
      const pi = { impTu: 1, impVous: 4, impNous: 3 }[formK];
      const v = f1(c.imp[pi]);
      const s = imperative(v, ind, dir);
      const note = dir.k === "en" && !ind.k && /[ae]$/.test(v) ? " The tu-form takes an s before en." : ind.k === "me" && dir.k === "en" ? " moi + en → m'en." : ind.k === "me" ? " me becomes moi at the end." : "";
      return res({ d: s + " !", a: [s, s.replace(/-/g, " ")] }, `Affirmative imperative: verb – direct – indirect – en, joined by hyphens.${note}`);
    }
    case "impNeg": {
      const s = join(["ne", ...pre, f1(c.imp[1]), "pas"]);
      return res({ d: s + " !", a: [s] }, `Negative imperative: normal order before the verb (${order}).`);
    }
  }
  return null;
}

export function promptParts(inf, dirK, indK) {
  const dir = DIR.find(x => x.k === dirK), ind = IND.find(x => x.k === indK);
  const obj = dir.k ? OBJECTS[inf][dir.i] : "";
  return [inf, obj, ind.k ? ind.lab : ""].filter(Boolean);
}
export const startsVowel = s => VOWEL.test(s);
