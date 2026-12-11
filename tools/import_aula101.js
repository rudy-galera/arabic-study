// Aula 101 (2026-12-11) — Unidade 9 começa (Apostila 2 pp.38-39): verbos abrir / fechar / ligar / desligar
// (tabela p.38) e pagar / vender (tabela p.39; comprar já existia), vocab do quadro p.38 + vocab da aula,
// e as frases com gabarito da professora (aula 101). Apostila 2 importada até a p.39. Idempotent.
const fs = require("fs");
const DIR = process.argv[2];
const P = f => DIR + "/" + f;
const DATE = "2026-12-11";
const TAG = " — Aula 101";
const log = [];

const V = (cat, catLabel, slug, pt, ar, arabizi) => ({ id: `voc-${cat}-${slug}`, cat, catLabel, pt, ar, arabizi });
const vocab = [
  // quadro da Apostila 2 p.38 (porta, janela, presente(s), ventilador já existiam)
  V("lugares","Lugares","setara","cortina","سِتارة","setara"),
  V("lugares","Lugares","takiif","ar-condicionado","تَكييف","takiif / takyif"),
  // aula 101
  V("lugares","Lugares","nur","luz","نور","nur"),
  V("lugares","Lugares","saydaleya","farmácia","الصيدلية","elsaydaleya"),
  V("lugares","Lugares","8assala","máquina de lavar roupa","غَسالة","8assala"),
  V("lugares","Lugares","sa5an","aquecedor (de água)","سَخان","sa5an"),
  V("lugares","Lugares","dafaya","aquecedor (de ambiente)","دَفاية","dafaya"),
  V("lugares","Lugares","mikrowave","micro-ondas","المايكرويف","elmicrowave"),
  V("outros","Outros","mouazaf","funcionário","موظف","mouazaf"),
  V("outros","Outros","mouazafin","os funcionários","الموظفين","elmouazafin"),
  V("outros","Outros","bernameg","programa (de TV)","برنامج","bernameg"),
  V("outros","Outros","segara","cigarro","السِجارة","elsegara"),
  V("adjetivos","Adjetivos comuns","7adis","moderno / moderna","حَديث / حَديثة","7adis / 7adissa"),
  V("sentimentos","Sentimentos","ba5af","eu fico com medo / tenho medo","أنا بَخاف","ana ba5af"),
  V("tempo","Tempo","3ala-elsa3a","por volta das (horas)","عَلى الساعة","3ala elsa3a"),
];

const E = (pt, ar, arabizi, src = "aula-101") => ({ pt, ar, arabizi, src });
const escrita = [
  // abrir
  E("Pode acender a luz do quarto, por favor? (m)","مُمكِن تِفتَح نور الأوضة لو سمحت؟","Momken tefta7 nur elouda lau sama7t?"),
  E("Pode acender a luz do quarto, por favor? (f)","مُمكِن تفتحي نور الأوضة لو سمحتي؟","Momken tefta7i nur elouda lau sama7ti?"),
  E("A farmácia abre 24 horas.","الصيدلية بِتِفتَح 24 (أربعة وعشرين) ساعة.","Elsaydaleya betefta7 24 sa3a."),
  E("Está muito frio, não quero abrir a janela.","الدُنيا بَرد أوي، مِش عايز أفتَح الشِباك.","Eldonya bard awi, mesh 3aeiz afta7 elshebak."),
  E("Ela está sozinha em casa, por isso não quer abrir a porta.","هي لِوَحدَها في البيت، عَشان كدة، مِش عايزة تِفتَح الباب.","Heya leua7daha fe elbeit, 3ashan keda mesh 3aeiza tefta7 elbab."),
  E("Nós sempre abrimos a loja às 7:20.","احنا دايماً بِنفتَح المَحَل الساعة سبعة وتِلت.","E7na dayman benefta7 elma7al elsa3a sab3a we telt."),
  E("Podem abrir a porta do carro, por favor?","مُمكِن تفتحوا باب العربية لو سمحتوا؟","Momken tefta7u bab el3arabeya lau sama7tu?"),
  E("Os funcionários não podem ligar o ar-condicionado.","الموظفين ماينفعش يفتحوا التَكييف.","Elmouazafin mayenfa3sh yefta7u eltakiif."),
  // fechar
  E("Pode apagar a luz antes de sair? Eu quero dormir. (m)","مُمكِن تِقفِل النور قَبل ما تُخرُج؟ أنا عايز أنام.","Momken te2fel elnur 2abl ma to5rog? Ana 3aeiz anam."),
  E("Pode apagar a luz antes de sair? Eu quero dormir. (f)","مُمكِن تِقفلي النور قبل ما تخرجي؟ أنا عايز أنام.","Momken te2fely elnur 2abl ma to5rogy? Ana 3aeiz anam."),
  E("Eu quero fechar a janela, mas o Ahmed está com calor.","أنا عايِز أقفِل الشِباك، بَس أحمَد حَران.","Ana 3aeiz a2fel elshebak bas Ahmed 7arran."),
  E("Ele não quer fechar a porta.","هو مِش عايز يِقفِل الباب.","Howa mesh 3aeiz ye2fel elbab."),
  E("A farmácia fecha por volta das 10:30.","الصيدلية بتقفل عَلى الساعة عشرة ونُص.","Elsaydaleya bete2fel 3ala elsa3a 3ashara we nos."),
  E("Vocês não podem apagar a luz da casa toda, porque as crianças ficam com medo.","ماينفعش تِقفلوا نور البيت كُلُه عشان الوِلاد بيخافوا.","Mayenfa3sh te2felu nur elbeit kolo 3ashan eluelad bei5afu."),
  // ligar
  E("Você quer lavar esta camisa? Eu vou ligar a máquina de lavar. (m)","انتَ عايز تغسل القَميص ده؟ هَشَغَل الغَسالة.","Enta 3aeiz te8sel el2amis da? Hasha8al el8assala."),
  E("Você quer lavar esta camisa? Eu vou ligar a máquina de lavar. (f)","انتي عايزة تغسلي القميص ده؟ هشغل الغسالة.","Enty 3aeiza te8sely el2amis da? Hasha8al el8assala."),
  E("Ahmed quer ligar o micro-ondas porque a comida está fria.","أحمَد عايز يِشَغَل المايكرويف عشان الأكل بارِد (ساقِع).","Ahmed 3aeiz yesha8al elmicrowave 3ashan elakl bared (sa2e3)."),
  E("Ela não quer ligar o rádio agora porque está com dor de cabeça.","هي مِش عايزة تشغل الراديو دلوقتي عشان مِصَدَعة.","Heya mesh 3aeiza tesha8al elradyo delua2ty 3ashan messada3a."),
  E("Nós sempre ligamos a TV quando estamos jantando, para assistir o programa do Ramez.","احنا دايماً بِنشَغَل التلفزيون لَما بِنتعَشى عَشان نِتفَرَج عَلى برنامج رامز.","E7na dayman bensha8al eltelefezion lamma benet3asha 3ashan netfarag 3ala bernameg Ramez."),
  E("As crianças não podem ligar a TV sozinhas, têm que dizer aos pais primeiro.","الأطفال ماينفعش يِشَغَلوا التلفزيون لوحدُهُم، لازِم يِقولوا لِماما وبابا الأوِل.","Elatfal mayenfa3sh yesha8alu eltelefezion leua7dohom, lazem ye2ulu le mama we baba elauel."),
  // desligar
  E("Pode apagar o cigarro, por favor?","مُمكِن تطفي السِجارة لو سمحت؟","Momken tetfi elsegara lau sama7t?"),
  E("Eu quero desligar o rádio antes de dormir.","أنا عايِز أطفي الراديو قبل ما أنام.","Ana 3aeiz atfi elradyo 2abl ma anam."),
  E("Ahmed precisa desligar o aquecedor antes de sair de casa.","أحمَد مِحتاج يِطفي السَخان قَبل ما يُخرُج مِن البيت.","Ahmed me7tag yetfi elsa5an 2abl ma yo5rog men elbeit."),
  E("Vocês estão ligando e desligando o aquecedor! Estou com frio!","انتوا بتشغلوا وبتطفوا الدفاية! أنا بَردان!","Entu betsha8alu we betetfu eldafaya! Ana bardan!"),
  E("Nós vamos desligar o celular para dormir.","احنا هَنِقفِل الموبايل عشان نِنام.","E7na hane2fel elmobile 3ashan nenam."),
  // vender / comprar
  E("Eu quero muito comprar um carro moderno, mas para isso tenho que vender o antigo.","أنا نِفسي أشتري عربية حديثة، بس عشان أعمِل كدة لازِم أبيع القديمة.","Ana nefsi ashtery 3arabeya 7adissa bas 3ashan a3mel keda lazem abi3 el2adima."),
  E("Você quer vender o apartamento por quanto? (m)","انتَ عايز تبيع الشقة بِكام؟","Enta 3aeiz tebi3 elsha2a bekam?"),
  E("Você quer vender o apartamento por quanto? (f)","انتي عايزة تبيعي الشقة بكام؟","Enty 3aeiza tebi3i elsha2a bekam?"),
];

const C = (eu, m, f, ele, ela, nos, voces, eles) => {
  const k = ["Eu","Você (m)","Você (f)","Ele","Ela","Nós","Vocês","Eles/Elas"]; const v = [eu,m,f,ele,ela,nos,voces,eles];
  return Object.fromEntries(k.map((x,i)=>[x,{ar:v[i][0],arabizi:v[i][1]}]));
};
const verbos = [
  { id:"verbo-fata7", pt:"abrir (também: acender a luz, ligar o AC)", ar:"يِفتَح", arabizi:"yefta7", grupo:"rotina",
    nota:"Apostila 2 p.38 + Aula 101. Também se usa para acender a luz (يِفتَح النور) e ligar o ar-condicionado (يفتحوا التَكييف).",
    conj:C(["أنا بَفتَح","Ana bafta7"],["انتَ بِتِفتَح","Enta betefta7"],["انتي بِتِفتَحي","Enty betefta7y"],["هوَ بيفتَح","Howa biefta7"],["هيَ بِتِفتَح","Heya betefta7"],["إحنا بِنِفتَح","E7na benefta7"],["انتوا بِتِفتَحوا","Entu betefta7u"],["هُما بيفتَحوا","Homa biefta7u"]) },
  { id:"verbo-2afal", pt:"fechar (também: apagar a luz, desligar o celular)", ar:"يِقفِل", arabizi:"ye2fel", grupo:"rotina",
    nota:"Apostila 2 p.38 + Aula 101. Também = apagar a luz (يِقفِل النور) e desligar o celular (هَنِقفِل الموبايل).",
    conj:C(["أنا بَقفِل","Ana ba2fel"],["انتَ بِتِقفِل","Enta bete2fel"],["انتي بِتِقفِلي","Enty bete2fely"],["هوَ بيقفِل","Howa bie2fel"],["هيَ بِتِقفِل","Heya bete2fel"],["إحنا بِنِقفِل","E7na bene2fel"],["انتوا بِتِقفِلوا","Entu bete2felu"],["هُما بيقفِلوا","Homa bie2felu"]) },
  { id:"verbo-sha8al", pt:"ligar (aparelho)", ar:"يِشَغَل", arabizi:"yesha8al", grupo:"rotina",
    nota:"Apostila 2 p.38 + Aula 101. Futuro: هَشَغَل الغَسالة (hasha8al el8assala).",
    conj:C(["أنا بَشَغَل","Ana basha8al"],["انتَ بتشَغَل","Enta betsha8al"],["انتي بتشَغَلي","Enty betsha8aly"],["هوَ بيشَغَل","Howa beisha8al"],["هيَ بتشَغَل","Heya betsha8al"],["إحنا بنشَغَل","E7na bensha8al"],["انتوا بتشَغَلوا","Entu betsha8alu"],["هُما بيشَغَلوا","Homa beisha8alu"]) },
  { id:"verbo-tafa", pt:"desligar / apagar (cigarro, aparelho)", ar:"يِطفي", arabizi:"yetfi", grupo:"rotina",
    nota:"Apostila 2 p.38 + Aula 101. Você (m) e Você (f) são iguais: بتطفي (betetfy). Ex.: مُمكِن تطفي السِجارة لو سمحت؟",
    conj:C(["أنا بَطفي","Ana batfy"],["انتَ بتطفي","Enta betetfy"],["انتي بتطفي","Enty betetfy"],["هوَ بيطفي","Howa bietfy"],["هيَ بتطفي","Heya betetfy"],["إحنا بنطفي","E7na benetfy"],["انتوا بتطفوا","Entu betetfu"],["هُما بيطفوا","Homa bietfu"]) },
  { id:"verbo-dafa3", pt:"pagar", ar:"يِدفَع", arabizi:"yetfa3", grupo:"rotina",
    nota:"Apostila 2 p.39. Escreve-se د mas a apostila transcreve com t (batfa3, bietfa3…). Na tabela, Eu aparece como «batf3» — normalizado para batfa3.",
    conj:C(["أنا بَدفَع","Ana batfa3"],["انتَ بِتِدفَع","Enta betetfa3"],["انتي بِتِدفَعي","Enty betetfa3y"],["هوَ بيدفَع","Howa bietfa3"],["هيَ بِتِدفَع","Heya betetfa3"],["إحنا بِنِدفَع","E7na benetfa3"],["انتوا بِتِدفَعوا","Entu betetfa3u"],["هُما بيدفَعوا","Homa bietfa3u"]) },
  { id:"verbo-ba3", pt:"vender", ar:"يِبيع", arabizi:"yebi3", grupo:"rotina",
    nota:"Apostila 2 p.39 + Aula 101. Ex.: لازِم أبيع القديمة (lazem abi3 el2adima); عايز تبيع الشقة بِكام؟",
    conj:C(["أنا بَبيع","Ana babi3"],["انتَ بتبيع","Enta betbi3"],["انتي بتبيعي","Enty betbi3y"],["هوَ بيبيع","Howa beibi3"],["هيَ بتبيع","Heya betbi3"],["إحنا بنبيع","E7na benbi3"],["انتوا بتبيعوا","Entu betbi3u"],["هُما بيبيعوا","Homa beibi3u"]) },
];

let s = fs.readFileSync(P("bank.js"), "utf8");
const i0 = s.indexOf("{", s.indexOf("const BANK"));
const hdr = s.slice(0, i0);
const B = JSON.parse(s.slice(i0, s.lastIndexOf("};") + 1));
const norm = x => (x || "").toLowerCase().replace(/[-\s?!.,()]/g, "");
{ const ids = new Set(B.vocab.map(x => x.id)), seen = new Set(B.vocab.map(x => norm(x.arabizi)));
  for (const it of vocab) { if (ids.has(it.id) || seen.has(norm(it.arabizi))) { log.push("skip vocab " + it.id); continue; } B.vocab.push(it); log.push("+ vocab " + it.id); } }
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
B.baseadoEm = "Aulas até 101 (2026-12-11) · Apostila nível básico · Apostila 2 pp.1-39 (Unidade 9 iniciada; p.39 até a tabela pagar/vender/comprar) · cards do site";
fs.writeFileSync(P("bank.js"), hdr + JSON.stringify(B, null, 1) + ";\n");

let h = fs.readFileSync(P("card-vocabulario.html"), "utf8");
for (const it of vocab) {
  if (h.includes(`arabizi:${JSON.stringify(it.arabizi)}`)) { log.push("card skip " + it.arabizi); continue; }
  const k = h.indexOf(`"${it.cat}": {`); if (k < 0) throw new Error("no cat " + it.cat);
  const at = h.indexOf("items: [", k) + "items: [".length;
  h = h.slice(0, at) + `\n        {pt:${JSON.stringify(it.pt + TAG)}, ar:${JSON.stringify(it.ar)}, arabizi:${JSON.stringify(it.arabizi)}},` + h.slice(at);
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
