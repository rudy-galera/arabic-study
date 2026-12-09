// Aula 100 (2026-12-09) — revisão do fim da Unidade 8: estruturas com sufixo (عَند / لِوَحد / مِن غير /
// مَعَ / نِفس / بَقال), possessivo em plural (مفاتيح) e feminino (مُشكِلة), modais e clima.
// Apostila 2 até a p.37 (fim da Unidade 8; vocabulário da p.37 já tinha entrado com a aula 99).
// Applied to bank.js + card-vocabulario.html. Idempotent.
const fs = require("fs");
const DIR = process.argv[2];
const P = f => DIR + "/" + f;
const DATE = "2026-12-09";
const log = [];

const V = (cat, catLabel, slug, pt, ar, arabizi) => ({ id: `voc-${cat}-${slug}`, cat, catLabel, pt, ar, arabizi });
const vocab = [
  V("outros","Outros","wala-7aga","nada","ولا حاجة","wala 7aga"),
  V("outros","Outros","eh-elly-7asal","o que é que aconteceu? (= مالَك؟)","ايه اللي حَصَل؟","eh elly 7asal?"),
  V("outros","Outros","7asal-5eir","tudo bem / não foi nada (resposta a «o que aconteceu?»)","حَصَل خير","7asal 5eir"),
  V("outros","Outros","mafati7","chaves","مفاتيح","mafati7"),
  V("tempo","Tempo","leilet","véspera (lit. «a noite de»)","ليلة","leilet"),
  V("tempo","Tempo","leilet-elkrismas","véspera de Natal","ليلة الكريسماس","leilet elkrismas"),
];

const poss = [
  { id: "poss-mafati7", pt: "Chaves (plural — sufixo direto)", ar: "مفاتيح", src: "aula-100 (" + DATE + ")",
    forms: {
      "Eu": { ar: "مفاتيحي", arabizi: "mafati7y" },
      "Ele": { ar: "مفاتيحُه", arabizi: "mafati7o" },
      "Ela": { ar: "مفاتيحها", arabizi: "mafati7ha" },
      "Você (m)": { ar: "مفاتيحَك", arabizi: "mafati7ak" },
      "Você (f)": { ar: "مفاتيحِك", arabizi: "mafati7ek" },
      "Nós": { ar: "مفاتيحنا", arabizi: "mafati7na" },
      "Vocês": { ar: "مفاتيحكوا", arabizi: "mafati7ku" },
      "Eles": { ar: "مفاتيحهُم", arabizi: "mafati7hom" },
    } },
  { id: "poss-moshkela", pt: "Problema (feminino — ة vira ت)", ar: "مُشكلة", src: "aula-100 (" + DATE + ")",
    forms: {
      "Eu": { ar: "مُشكلتي", arabizi: "moshkelty" },
      "Ele": { ar: "مُشكِلتُه", arabizi: "moshkelto" },
      "Ela": { ar: "مُشكِلِتها", arabizi: "moshkeletha" },
      "Você (m)": { ar: "مُشكِلتَك", arabizi: "moshkeltak" },
      "Você (f)": { ar: "مُشكِلتِك", arabizi: "moshkeltek" },
      "Nós": { ar: "مُشكِلِتنا", arabizi: "moshkeletna" },
      "Vocês": { ar: "مُشكِلِتكوا", arabizi: "moshkeletku" },
      "Eles": { ar: "مُشكِلِتهُم", arabizi: "moshkelethom" },
    } },
];

const E = (pt, ar, arabizi, src = "aula-100") => ({ pt, ar, arabizi, src });
const escrita = [
  E("Eu não tenho irmãos.","أنا ماعنديش اخوات.","Ana ma3andish e5uat."),
  E("Hossam não tem carro.","حُسام ماعندوش عربية.","Hossam ma3andush 3arabeya."),
  E("Nós não temos folga esta semana.","احنا ماعندناش أجازة في الأسبوع ده.","E7na ma3andenash agaza fe elosbu3 da."),
  E("Vocês vão para o supermercado sozinhos?","انتوا هَتروحوا السوبرماركت لوحدُكوا؟","Entu hatru7u elsupermarket leua7doku?"),
  E("Por que você quer ficar sozinho? O que aconteceu? (m)","انتَ عايز تُقعُد لِوَحدَك ليه؟ ايه اللي حَصَل؟","Enta 3aeiz to3od leua7dak leh? Eh elly 7asal?"),
  E("Por que você quer ficar sozinha? O que aconteceu? (f)","انتي عايزة تقعدي لوحدك ليه؟ ايه اللي حصَل؟","Enty 3aeiza to3ody leua7dek leh? Eh elly 7asal?"),
  E("Ela não gosta de viajar sem o marido dela.","هي مابتحِبِش تِسافِر مِن غير جوزها.","Heya mabet7ebesh tessafer men 8eir gozha."),
  E("Eu não quero almoçar sem você. (m)","أنا مش عايز أتغَدى مِن غيرَك.","Ana mesh 3aeiz at8ada men 8eirak."),
  E("Eu não quero almoçar sem você. (f)","أنا مش عايز أتغَدى مِن غيرِك.","Ana mesh 3aeiz at8ada men 8eirek."),
  E("Eu não tenho dinheiro (comigo) agora.","أنا مِش معايا فلوس دِلوقتي.","Ana mesh ma3aya felus delua2ty."),
  E("Pode dançar comigo? (m)","ممكن تُرقُص معايا؟","Momken tor2os ma3aya?"),
  E("Pode dançar comigo? (f)","ممكن تُرقُصي معايا؟","Momken tor2osy ma3aya?"),
  E("Eu quero muito comprar um carro novo no Natal.","أنا نفسي أشتِري عربية جديدة في الكريسماس.","Ana nefsy ashtery 3arabeya gedida fe elkrismas."),
  E("Eu quero muito te ver na véspera de Natal. (m)","أنا نِفسي أشوفَك في ليلة الكريسماس.","Ana nefsy ashufak fe leilet elkrismas."),
  E("Faz uma semana que eu não estudo árabe.","بَقالي أُسبوع مابذاكِرش عربي.","Ba2aly osbu3 mabazakersh 3arabi."),
  E("Faz muito tempo que eu não encontro o meu amigo.","بَقالي كتير مابقابِلش صاحبي.","Ba2aly ketir maba2abelsh sa7by."),
  E("Faz quanto tempo que você está tentando me ligar? (m)","بَقالَك قَد ايه بِتحاوِل تِتِصِل بِيا؟","Ba2alak 2ad eh bet7auel tetessel beya?"),
  E("Faz quanto tempo que você está tentando me ligar? (f)","بقالِك قد ايه بتحاولي تتصلي بيا؟","Ba2alek 2ad eh bet7auly tetessly beya?"),
  E("Vocês deveriam ajudar os seus amigos.","انتوا المَفروض تِساعدوا أصحابكوا.","Entu elmafrud tesa3du as7abku."),
  E("É proibido nadar nesta praia porque está chovendo há duas horas.","مَمنوع تِعوم في البَحر ده عشان الدُنيا بِتمَطَر بَقالها ساعتين.","Mamnu3 te3um fe elba7r da 3ashan eldonya betmatar ba2alha sa3tein."),
  E("Eu não vou conseguir ir à reunião porque está muito frio e eu estou doente.","أنا مِش هَقدَر أروح الإجتِماع عشان الدُنيا بَرد أوي وأنا تَعبان.","Ana mesh ha2dar aru7 elektema3 3ashan eldonya bard awi we ana ta3ban."),
  E("Não pode beber este chá, está muito quente.","ماينفَعش تشرَب الشاي ده، سُخن أوي.","Mayenfa3sh teshrab elshay da, so5n awi."),
];

let s = fs.readFileSync(P("bank.js"), "utf8");
const i0 = s.indexOf("{", s.indexOf("const BANK"));
const hdr = s.slice(0, i0);
const B = JSON.parse(s.slice(i0, s.lastIndexOf("};") + 1));
const norm = x => (x || "").toLowerCase().replace(/[-\s?!.,()]/g, "");
{ const ids = new Set(B.vocab.map(x => x.id)), seen = new Set(B.vocab.map(x => norm(x.arabizi)));
  for (const it of vocab) { if (ids.has(it.id) || seen.has(norm(it.arabizi))) { log.push("skip vocab " + it.id); continue; } B.vocab.push(it); log.push("+ vocab " + it.id); } }
for (const p of poss) { if (B.possessivos.some(x => x.id === p.id)) log.push("skip poss " + p.id); else { B.possessivos.push(p); log.push("+ poss " + p.id); } }
let n = Math.max(...B.escrita.map(e => +((e.id.match(/^esc-(\d+)/) || [0, 0])[1])));
const escSeen = new Set(B.escrita.map(e => norm(e.arabizi)));
for (const e of escrita) {
  if (escSeen.has(norm(e.arabizi))) { log.push("skip dup escrita " + e.arabizi); continue; }
  n++;
  const slug = e.pt.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50);
  B.escrita.push({ id: `esc-${n}-${slug}`, ...e }); escSeen.add(norm(e.arabizi)); log.push(`+ escrita esc-${n}-${slug}`);
}
B.version = DATE;
B.baseadoEm = "Aulas até 100 (2026-12-09) · Apostila nível básico · Apostila 2 pp.1-37 (Unidades 7-8 completas) · cards do site";
fs.writeFileSync(P("bank.js"), hdr + JSON.stringify(B, null, 1) + ";\n");

let h = fs.readFileSync(P("card-vocabulario.html"), "utf8");
for (const it of vocab) {
  if (h.includes(`arabizi:${JSON.stringify(it.arabizi)}`)) { log.push("card skip " + it.arabizi); continue; }
  const k = h.indexOf(`"${it.cat}": {`); if (k < 0) throw new Error("no cat " + it.cat);
  const at = h.indexOf("items: [", k) + "items: [".length;
  h = h.slice(0, at) + `\n        {pt:${JSON.stringify(it.pt + " — Aula 100")}, ar:${JSON.stringify(it.ar)}, arabizi:${JSON.stringify(it.arabizi)}},` + h.slice(at);
  log.push("card " + it.cat + " + " + it.arabizi);
}
fs.writeFileSync(P("card-vocabulario.html"), h);
console.log(log.join("\n"));
