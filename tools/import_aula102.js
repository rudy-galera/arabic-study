// Aula 102 (2026-12-16) — Apostila 2 pp.40-41 (+ p.42, 1º exercício = atividade de casa, ainda sem gabarito):
// verbos usar (x2) / consertar / colocar (tabelas pp.40-41), vocab dos quadros e da aula, e as frases com
// gabarito da professora. Uso: node tools/import_aula102.js <daily-study>. Idempotent.
const fs = require("fs");
const DIR = process.argv[2];
const P = f => DIR + "/" + f;
const DATE = "2026-12-16";
const log = [];

const V = (cat, catLabel, slug, pt, ar, arabizi, from = "Aula 102") => ({ id: `voc-${cat}-${slug}`, cat, catLabel, pt, ar, arabizi, from });
const L = "Lugares", O = "Outros", M = "Compras e dinheiro";
const vocab = [
  // quadros da Apostila 2 pp.40-41 (novo, antigo, laptop, caderno, bolsa, livros já existiam)
  V("compras",M,"cash","à vista / em dinheiro","كاش","cash","Aula 102 · Ap.2 p.40"),
  V("compras",M,"fatura","conta / fatura","فاتورة","fatura","Aula 102 · Ap.2 p.40"),
  V("tempo","Tempo","a5er-el-shahr","final do mês","أخِر الشَهر","a5er el shahr","Ap.2 p.40"),
  V("outros",O,"shampoo","xampu","شامبو","shampoo","Aula 102 · Ap.2 p.41"),
  V("lugares",L,"talaga","geladeira","تَلاجة","talaga","Aula 102 · Ap.2 p.41"),
  V("lugares",L,"vasa","vaso","فازة","vasa","Ap.2 p.41"),
  V("lugares",L,"tarabeza","mesa","تَرابيزة","tarabeza","Ap.2 p.41"),
  // aula 102
  V("compras",M,"visa","cartão (Visa)","فيزا","visa"),
  V("compras",M,"fauatir","contas / faturas (plural)","فَواتير","fauatir"),
  V("compras",M,"igar","aluguel","إيجار","igar"),
  V("compras",M,"se3r","preço","سِعر","se3r"),
  V("outros",O,"mokalma","chamada (telefônica)","مُكالمة","mokalma"),
  V("outros",O,"zaka2-estena3i","inteligência artificial (IA)","الذكاء الاصطناعي","elzaka2 elestena3i"),
  V("outros",O,"gouanti","luvas","جوانتي","gouanti"),
  V("outros",O,"mequiaj","maquiagem","مكياج","mequiaj"),
  V("outros",O,"mekaniki","mecânico","ميكانيكي","mekaniki"),
  V("outros",O,"kahroba2i","eletricista","كهربائي","kahroba2i"),
  V("outros",O,"sha8al","funcionando / que funciona (m / f)","شَغال / شَغالة","sha8al / sha8ala"),
  V("outros",O,"mofta7","chave","مُفتاح","mofta7"),
  V("lugares",L,"7anafeya","torneira","حَنَفية","7anafeya"),
  V("lugares",L,"sofra","mesa de jantar","سُفرة","sofra"),
];

const E = (pt, ar, arabizi, src = "aula-102") => ({ pt, ar, arabizi, src });
const escrita = [
  // pagar
  E("Eu gosto de pagar em cartão.","أنا بَحِب أدفَع بالفيزا.","Ana ba7eb atfa3 belvisa."),
  E("Ahmed precisa pagar o aluguel antes do dia 10.","أحمَد مِحتاج يِدفَع الإيجار قَبل يوم 10.","Ahmed mei7tag yetfa3 eligar 2abl youm 3ashara."),
  E("Nada não quer pagar o preço todo agora.","ندى مِش عايزة تِدفَع السِعر كُلُه دلوقتي.","Nada mesh 3aeiza tetfa3 else3r kolo delua2ty."),
  E("O senhor quer pagar à vista ou em cartão?","حَضرِتَك عايز تِدفَع كاش وَلا فيزا؟","7adretak 3aeiz tetfa3 cash wala visa?"),
  E("A senhora quer pagar à vista ou em cartão?","حَضرِتِك عايزة تِدفَعي كاش وَلا فيزا؟","7adretek 3aeiza tetfa3y cash wala visa?"),
  E("Nós sempre pagamos à vista porque não gostamos de pagar em cartão.","احنا دايماً بِنِدفَع كاش عشان مابنحبش ندفَع بالفيزا.","E7na dayman benetfa3 cash 3ashan maben7ebesh netfa3 belvisa."),
  E("Vocês têm que pagar o aluguel amanhã.","انتوا لازِم تِدفَعوا الإيجار بكرة.","Entu lazem tetfa3u eligar bokra."),
  E("Ahmed e Mostafa precisam pagar as contas de luz e água na segunda-feira de manhã.","أحمَد ومُصطَفى مِحتاجين يِدفَعوا فواتير النور والماية يوم الاتنين الصُبح.","Ahmed we Mostafa mei7tagin yetfa3u fauatir elnur we elmaya youm eletnein elsob7."),
  // usar (استخدم)
  E("Posso usar o seu celular para fazer uma chamada?","مُمكِن أستَخدِم موبايلَك عشان أعمل مُكالمة؟","Momken asta5dem mobaylak 3ashan a3mel mokalma?"),
  E("Ali sempre usa as minhas coisas!","علي دايماً بيستَخدِم حاجاتي!","3Aly dayman biesta5dem 7agaty!"),
  E("A minha irmã gosta muito de usar este xampu!","أختي بِتحِب تِستَخدِم الشامبو ده أوي!","O5ty bet7eb testa5dem elshampoo da awi!"),
  E("Você está usando esta caneta? Se não, posso usá-la? (m)","انتَ بِتِستَخدِم القلم ده؟ لَو لا، مُمكِن أستَخدِمُه؟","Enta betesta5dem el2alam da? Lau la2, momken asta5demo?"),
  E("Você está usando esta caneta? Se não, posso usá-la? (f)","انتي بِتِستَخدِمي القلم ده؟ لَو لا، مُمكِن أستَخدِمُه؟","Enty betesta5demy el2alam da? Lau la2, momken asta5demo?"),
  E("Nós usamos muito a IA na empresa.","احنا بنستخدِم الذكاء الاصطناعي في الشركة كتير.","E7na benesta5dem elzaka2 elestena3i fe elsherka ketir."),
  // usar (استعمل)
  E("Vocês não podem usar as minhas coisas! Não é permitido!","ماينفَعش تِستَعمِلوا حاجاتي! مِش مَسموح!","Mayenfa3sh testa3melu 7agaty! Mesh masmu7!"),
  E("Os meus colegas gostam de usar o meu computador porque é moderno.","زمايلي بيحبوا يِستَعمِلوا لابتوبي عشانُه حَديث.","Zamayly bei7ebu yesta3melu laptopy 3ashano 7adis."),
  E("Eu sempre uso luvas quando cozinho.","أنا دايماً بَستَعمِل جوانتي لَمّا بَطبُخ.","Ana dayman basta3mel gouanti lamma batbo5."),
  E("Sara gosta de comprar maquiagem, mas ela não a usa muito.","سارة بتحِب تِشتري مكياج بَس هي مابتِستَعمِلوش كتير.","Sara bet7eb teshtery mequiaj bas heya mabetesta3melush ketir."),
  // consertar
  E("Eu preciso ir ao mecânico amanhã para consertar o carro.","أنا مِحتاج أروح الميكانيكي بكرة عشان أصَلَح العربية.","Ana mei7tag aru7 elmekaniki bokra 3ashan assala7 el3arabeya."),
  E("Ahmed sabe consertar tudo em casa.","أحمَد بيعرَف يِصَلَح كُل حاجة في البيت.","Ahmed bie3raf yessala7 kol 7aga fe elbeit."),
  E("Rania quer consertar o carro, mas ela não conhece um mecânico bom.","رانيا عايزة تِصَلَح العربية بَس هي ماتِعرَفش ميكانيكي كويس.","Rania 3aeiza tessala7 el3arabeya bas heya mate3rafsh mekaniki kowayes."),
  E("Você pode consertar esta torneira? (m)","مُمكِن تِصَلَح الحَنَفية دي؟","Momken tessala7 el7anafeya di?"),
  E("Você pode consertar esta torneira? (f)","مُمكِن تِصَلَحي الحَنَفية دي؟","Momken tessala7y el7anafeya di?"),
  E("Nós estamos tentando ligar o ar-condicionado, mas não está funcionando; precisamos ligar para o eletricista para consertá-lo.","احنا بنحاوِل نِشَغَل التكييف بَس مِش شَغال، مِحتاجين نِتِصِل بالكهربائي عشان يِصَلَحُه.","E7na ben7auel nesha8al eltakiif bas mesh sha8al, mei7tagin netessel belkahroba2i 3ashan yessala7o."),
  // colocar
  E("Eu sempre coloco as minhas chaves na mesa de jantar.","أنا دايماً بَحُط مفاتيحي على السُفرة.","Ana dayman ba7ot mafati7y 3ala elsofra."),
  E("Ahmed às vezes coloca o computador dele no escritório do gerente.","أحمَد ساعات بيحُط لابتوبُه في مَكتَب المُدير.","Ahmed sa3at bei7ot laptopo fe maktab elmodir."),
  E("É necessário que você coloque a comida na geladeira antes de dormir. (m)","ضَروري تِحُط الأكل في التلاجة قبل ما تِنام.","Darury te7ot elakl fe eltalaga 2abl ma tenam."),
  E("É necessário que você coloque a comida na geladeira antes de dormir. (f)","ضَروري تِحُطي الأكل في التلاجة قبل ما تِنامي.","Darury te7oty elakl fe eltalaga 2abl ma tenamy."),
  E("Nós não queremos colocar as coisas do Karim no nosso quarto.","احنا مِش عايزين نحُط حاجات كريم في أوضِتنا.","E7na mesh 3aeizin no7ot 7agat Karim fe oudetna."),
];

const C = (eu, m, f, ele, ela, nos, voces, eles) => {
  const k = ["Eu","Você (m)","Você (f)","Ele","Ela","Nós","Vocês","Eles/Elas"]; const v = [eu,m,f,ele,ela,nos,voces,eles];
  return Object.fromEntries(k.map((x,i)=>[x,{ar:v[i][0],arabizi:v[i][1]}]));
};
const verbos = [
  { id:"verbo-esta5dem", pt:"usar (verbo com خ)", ar:"يِستَخدِم", arabizi:"yesta5dem", grupo:"rotina",
    nota:"Apostila 2 pp.40-41 + Aula 102. Sinônimo de يِستَعمِل (yesta3mel). Ex.: مُمكِن أستَخدِم موبايلَك؟ (Momken asta5dem mobaylak?)",
    conj:C(["أنا بَستَخدِم","Ana basta5dem"],["انتَ بِتِستَخدِم","Enta betesta5dem"],["انتي بِتِستَخدِمي","Enty betesta5demy"],["هوَ بيستَخدِم","Howa biesta5dem"],["هيَ بِتِستَخدِم","Heya betesta5dem"],["إحنا بِنِستَخدِم","E7na benesta5dem"],["انتوا بِتِستَخدِموا","Entu betesta5demu"],["هُما بيستَخدِموا","Homa biesta5demu"]) },
  { id:"verbo-esta3mel", pt:"usar (verbo com ع)", ar:"يِستَعمِل", arabizi:"yesta3mel", grupo:"rotina",
    nota:"Apostila 2 pp.40-41 + Aula 102. Sinônimo de يِستَخدِم (yesta5dem). Na tabela, Ela aparece como «بيستَعمِل» (erro de digitação; o arabizi betesta3mel está certo) — corrigido. Negativo: مابتِستَعمِلوش = ela não o/a usa.",
    conj:C(["أنا بَستَعمِل","Ana basta3mel"],["انتَ بِتِستَعمِل","Enta betesta3mel"],["انتي بِتِستَعمِلي","Enty betesta3mely"],["هوَ بيستَعمِل","Howa biesta3mel"],["هيَ بِتِستَعمِل","Heya betesta3mel"],["إحنا بِنِستَعمِل","E7na benesta3mel"],["انتوا بِتِستَعمِلوا","Entu betesta3melu"],["هُما بيستَعمِلوا","Homa biesta3melu"]) },
  { id:"verbo-sala7", pt:"consertar", ar:"يِصَلَح", arabizi:"yessala7", grupo:"rotina",
    nota:"Apostila 2 pp.40-41 + Aula 102. Ex.: عشان أصَلَح العربية (3ashan assala7 el3arabeya); يِصَلَحُه (yessala7o) = consertá-lo. Vocês: a tabela traz «betsala7u»; aqui com ss, como nas outras pessoas.",
    conj:C(["أنا بَصَلَح","Ana bassala7"],["انتَ بتصَلَح","Enta betssala7"],["انتي بتصَلَحي","Enty betssala7y"],["هوَ بيصَلَح","Howa beissala7"],["هيَ بتصَلَح","Heya betssala7"],["إحنا بِنصَلَح","E7na benssala7"],["انتوا بِتصَلَحوا","Entu betssala7u"],["هُما بيصَلَحوا","Homa beissala7u"]) },
  { id:"verbo-7at", pt:"colocar / pôr", ar:"يِحُط", arabizi:"ye7ot", grupo:"rotina",
    nota:"Apostila 2 pp.40-41 + Aula 102. Ex.: بَحُط مفاتيحي على السُفرة (ba7ot mafati7y 3ala elsofra); ضَروري تِحُط الأكل في التلاجة (darury te7ot elakl fe eltalaga).",
    conj:C(["أنا بَحُط","Ana ba7ot"],["انتَ بتحُط","Enta bet7ot"],["انتي بتحُطي","Enty bet7oty"],["هوَ بيحُط","Howa bei7ot"],["هيَ بتحُط","Heya bet7ot"],["إحنا بِنحُط","E7na ben7ot"],["انتوا بتحُطوا","Entu bet7otu"],["هُما بيحُطوا","Homa bei7otu"]) },
];

let s = fs.readFileSync(P("bank.js"), "utf8");
const i0 = s.indexOf("{", s.indexOf("const BANK"));
const hdr = s.slice(0, i0);
const B = JSON.parse(s.slice(i0, s.lastIndexOf("};") + 1));
const norm = x => (x || "").toLowerCase().replace(/[-\s?!.,()]/g, "");
{ const ids = new Set(B.vocab.map(x => x.id)), seen = new Set(B.vocab.map(x => norm(x.arabizi)));
  for (const { from, ...it } of vocab) { if (ids.has(it.id) || seen.has(norm(it.arabizi))) { log.push("skip vocab " + it.id); continue; } B.vocab.push(it); log.push("+ vocab " + it.id); } }
for (const v of verbos) { const { nota, ...b } = v; if (B.verbos.some(x => x.id === v.id)) log.push("skip verbo " + v.id); else { B.verbos.push(b); log.push("+ verbo " + v.id); } }
let n = Math.max(...B.escrita.map(e => +((e.id.match(/^esc-(\d+)/) || [0, 0])[1])));
const escSeen = new Set(B.escrita.map(e => norm(e.arabizi)));
for (const e of escrita) {
  if (escSeen.has(norm(e.arabizi))) { log.push("skip dup escrita " + e.arabizi); continue; }
  n++;
  const slug = e.pt.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50);
  B.escrita.push({ id: `esc-${n}-${slug}`, ...e }); escSeen.add(norm(e.arabizi)); log.push(`+ escrita esc-${n}-${slug}`);
}
B.version = DATE;
B.baseadoEm = "Aulas até 102 (2026-12-16) · Apostila nível básico · Apostila 2 pp.1-42 (p.42 até o diálogo da Soha, sem gabarito ainda) · cards do site";
// فُرن já existia só como "padaria"; a p.41 ensina "forno" (mesma palavra)
{ const f = B.vocab.find(x => x.id === "voc-lugares-forn"); if (f && f.pt === "padaria") { f.pt = "padaria / forno"; log.push("~ forn"); } }
fs.writeFileSync(P("bank.js"), hdr + JSON.stringify(B, null, 1) + ";\n");

let h = fs.readFileSync(P("card-vocabulario.html"), "utf8");
for (const it of vocab) {
  if (h.includes(`arabizi:${JSON.stringify(it.arabizi)}`)) { log.push("card skip " + it.arabizi); continue; }
  const k = h.indexOf(`"${it.cat}": {`); if (k < 0) throw new Error("no cat " + it.cat);
  const at = h.indexOf("items: [", k) + "items: [".length;
  h = h.slice(0, at) + `\n        {pt:${JSON.stringify(it.pt + " — " + it.from)}, ar:${JSON.stringify(it.ar)}, arabizi:${JSON.stringify(it.arabizi)}},` + h.slice(at);
  log.push("card " + it.cat + " + " + it.arabizi);
}
fs.writeFileSync(P("card-vocabulario.html"), h);

let cv = fs.readFileSync(P("card-verbos.html"), "utf8");
const row = (p, c) => `        {p:${JSON.stringify(p)}, ar:${JSON.stringify(c.ar)}, arabizi:${JSON.stringify(c.arabizi)}},`;
let add = "";
for (const v of verbos) {
  if (cv.includes(`arabizi:${JSON.stringify(v.arabizi)},`)) { log.push("card-verbos skip " + v.arabizi); continue; }
  const c = v.conj;
  add += `    {grupo:"rotina", pt:${JSON.stringify(v.pt)}, ar:${JSON.stringify(v.ar)}, arabizi:${JSON.stringify(v.arabizi)},
      table:[
${row("Você (f)", c["Você (f)"])}
${row("Você (m)", c["Você (m)"])}
${row("Ela", c["Ela"])}
${row("Ele", c["Ele"])}
${row("Eu", c["Eu"])}
      ],
      nos:{ar:${JSON.stringify(c["Nós"].ar)}, arabizi:${JSON.stringify(c["Nós"].arabizi)}},
      entu:{ar:${JSON.stringify(c["Vocês"].ar)}, arabizi:${JSON.stringify(c["Vocês"].arabizi)}},
      homa:{ar:${JSON.stringify(c["Eles/Elas"].ar)}, arabizi:${JSON.stringify(c["Eles/Elas"].arabizi)}},
      nota:${JSON.stringify(v.nota)}},
`;
  log.push("card-verbos + " + v.arabizi);
}
if (add) { const k = cv.indexOf('{grupo:"rotina", pt:"vir"'); if (k < 0) throw new Error("anchor"); const at = cv.lastIndexOf("\n", k) + 1; cv = cv.slice(0, at) + add + cv.slice(at); }
fs.writeFileSync(P("card-verbos.html"), cv);
console.log(log.join("\n"));
