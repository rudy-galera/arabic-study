// Aula 103 (2026-12-18) — Apostila 2 pp.42-46: gabarito do diálogo da Soha (p.42), leituras pp.43-44 + quadro da p.44,
// sugestões com yala / ta3ala / mategy (p.45), "gostaria" com te7eb (p.46) e verbo deixar (p.44; tabela completa na p.81).
// Sem gabarito, fora do banco: diálogo Amir e o pai (p.42) e exercícios em branco das pp.45-46.
// Uso: node tools/import_aula103.js <daily-study>. Idempotent.
const fs = require("fs");
const DIR = process.argv[2];
const P = f => DIR + "/" + f;
const DATE = "2026-12-18";
const log = [];

const V = (cat, catLabel, slug, pt, ar, arabizi, from = "Aula 103") => ({ id: `voc-${cat}-${slug}`, cat, catLabel, pt, ar, arabizi, from });
const S = "Saudações e cortesia", L = "Lugares", O = "Outros";
const vocab = [
  // sugestões e "gostaria"
  V("saudacoes",S,"mategy-mategu","que tal…? / vamos…? (sugestão: singular / plural)","ماتيجي / ماتيجوا","mategy / mategu","Aula 103 · Ap.2 p.45"),
  V("saudacoes",S,"yala-neru7","vamos (embora) + verbo: vamos ao shopping!","يَلا نِروح المول!","yala neru7 elmall","Ap.2 p.45"),
  V("saudacoes",S,"te7eb","gostaria de…? (para homem)","تِحِب","te7eb","Ap.2 p.46"),
  V("saudacoes",S,"a7eb","(eu) gostaria (resposta: sim, gostaria)","أحِب","a7eb","Ap.2 p.46"),
  V("saudacoes",S,"ma7ebesh","(eu) não gostaria (resposta)","ماحِبِش","ma7ebesh","Ap.2 p.46"),
  // parabéns
  V("saudacoes",S,"kol-sana-we-enta-tayeb","parabéns (datas anuais: aniversário, ano novo) — para homem","كُل سنة وانتَ طَيِب","kol sana we enta tayeb"),
  V("saudacoes",S,"kol-sana-we-enty-tayeba","parabéns (datas anuais: aniversário, ano novo) — para mulher","كُل سنة وانتي طَيِبة","kol sana we enty tayeba"),
  V("saudacoes",S,"kol-sana-we-7adretak-tayeb","parabéns (datas anuais) — formal, para homem","كُل سنة وحَضرِتَك طَيِب","kol sana we 7adretak tayeb"),
  // quadro e texto da p.44
  V("lugares",L,"ard","chão","أرض","ard","Ap.2 p.44"),
  V("outros",O,"zebala","lixo","زِبالة","zebala","Ap.2 p.44"),
  V("outros",O,"le3ab","brinquedos","لِعَب","le3ab","Ap.2 p.44"),
  V("saudacoes",S,"7ader","está bem / sim, senhor(a) (obedecendo a um pedido)","حاضِر","7ader","Ap.2 p.44"),
  V("saudacoes",S,"7abiby","meu querido / meu amor","حَبيبي","7abiby","Ap.2 p.44"),
  V("outros",O,"mobaylat","celulares","موبايلات","mobaylat","Ap.2 p.43"),
  // aula 103
  V("outros",O,"wa7ed-tany","outro (um outro)","واحِد تاني","wa7ed tany"),
  V("outros",O,"wa7da-tanya","outra (uma outra)","واحدة تانية","wa7da tanya"),
  V("pronomes","Pronomes pessoais e possessivos","bita3ty","meu / minha (objeto feminino, vem depois)","بِتاعتي","bita3ty"),
  V("outros",O,"felm-gedid","um filme novo","فيلم جِديد","felm gedid"),
  V("outros",O,"elfelm-elgedid","o filme novo (الـ nas duas palavras)","الفيلم الجِديد","elfelm elgedid"),
  V("outros",O,"ba7tafel","eu celebro / comemoro","أنا بَحتَفِل","ana ba7tafel"),
  V("tempo","Tempo","elsana-elgedida","o ano novo (lit. o novo ano)","السنة الجِديدة","elsana elgedida"),
  V("outros",O,"business","negócio / empreendimento","بيزنِس","business"),
  V("outros",O,"zabatet","deu certo","ظَبَطِت","zabatet"),
  V("outros",O,"yemken-tozbot","talvez dê certo","يِمكِن تُظبُط","yemken tozbot"),
];
// palavras que já existiam e ganharam um sentido ensinado agora (só o pt muda; id intacto)
const ptFix = [
  ["voc-outros-basket", "basquete", "basquete / cesto (de lixo)", "basket"],
  ["voc-outros-mashru3", "projeto", "projeto / negócio", "mashru3"],
  ["voc-saudacoes-ta3ala-ta3ali-ta3alu", "venha (m) / venha (f) / venham", "venha (m) / venha (f) / venham — também «vamos…!» (sugestão)", "ta3ala / ta3ali / ta3alu"],
];
const familia = [{ id: "fam-7amaty", pt: "minha sogra", ar: "حَماتي", arabizi: "7amaty", from: "Aula 103" }];

const E = (pt, ar, arabizi, src = "aula-103") => ({ pt, ar, arabizi, src });
const escrita = [
  // gabarito do diálogo da Soha (p.42)
  E("Soha, você está bem?","يا سُها، انتي كويسة؟","Ya Soha, enty kowayesa?"),
  E("Meu celular não está funcionando, e eu o uso muito no trabalho.","موبايلي مِش شَغال، وأنا بَستَخدِمُه كتير في الشُغل.","Mobayly mesh sha8al, we ana basta5demo ketir fe elsho8l."),
  E("Você pode comprar um novo! (f)","مُمكِن تِشتِري واحِد جِديد!","Momken teshtery wa7ed gedid!"),
  E("Eu não quero comprar um novo, eu não tenho dinheiro suficiente, eu quero consertá-lo. (f)","أنا مِش عايزة أشتِري واحِد جِديد، أنا مِش مَعايا فِلوس كِفاية، أنا عايزة أصَلَحُه.","Ana mesh 3aeiza ashtery wa7ed gedid, ana mesh ma3aya felus kefaya, ana 3aeiza assala7o."),
  E("Você pode vender esse celular e comprar outro novo! (f)","مُمكِن تِبيعي الموبايل ده وتِشتِري واحِد تاني جِديد!","Momken tebi3y elmobile da we teshtery wa7ed tany gedid!"),
  E("Eu posso te ajudar, você pode usar o meu cartão! (f)","أنا مُمكِن أساعدِك، مُمكِن تِستَخدِمي الفيزا بِتاعتي!","Ana momken assa3dek, momken testa5demy elvisa bita3ty!"),
  E("O shopping abre amanhã às 10h, vamos juntas?","المول بيفتَح بُكرة الساعة عَشَرة، يَلا نِروح مَعَ بَعض؟","Elmall biefta7 bokra elsa3a 3ashara, yala neru7 ma3a ba3d?"),
  E("Sim, claro (com certeza)!","أيوة، طَبعاً (أكيد)!","Aywa, tab3an (akid)!"),
  // yala
  E("Vamos visitar a vovó na sexta-feira! (yala)","يَلا نِزور تيتة يوم الجُمعة!","Yala nezur teta youm elgom3a!"),
  E("Vamos à praia, comer sorvete e tomar sol! (yala)","يَلا نِروح البَحر وناكُل أيس كريم وناخُد شَمس!","Yala neru7 elba7r we nakol ice cream we na5od shams!"),
  E("Vamos comprar pipoca e assistir ao filme novo no cinema! (yala)","يَلا نِشتِري فِشار ونِتفَرَج عَلى الفيلم الجِديد في السينما!","Yala neshtery feshar we netfarag 3ala elfelm elgedid fe elcinema!"),
  E("Vamos telefonar para o vovô para lhe desejar parabéns. (yala)","يَلا نِتِصِل بِجِدو عَشان نِقولُه كُل سنة وحَضرِتَك طَيِب.","Yala netessel be gedo 3ashan ne2olo kol sana we 7adretak tayeb."),
  // ta3ala / ta3ali / ta3alu
  E("Vamos tirar um dia de folga amanhã, desligar os nossos celulares e descansar um pouco! (ta3ala, para homem)","تَعالى ناخُد أجازة بُكرة ونِقفِل موبايلنا ونِرَيَح شوية!","Ta3ala na5od agaza bokra we ne2fel mobaylna we neraya7 shewaya!"),
  E("Vamos tirar um dia de folga amanhã, desligar os nossos celulares e descansar um pouco! (ta3ali, para mulher)","تَعالي ناخُد أجازة بُكرة ونِقفِل موبايلنا ونِرَيَح شوية!","Ta3ali na5od agaza bokra we ne2fel mobaylna we neraya7 shewaya!"),
  E("Vamos fazer uma festa na casa dos sogros no fim de semana para celebrar o ano novo! (ta3alu, para várias pessoas)","تَعالوا نِعمِل حَفلة في بيت حَمايا وحَماتي في الويكند عَشان نِحتَفِل بالسنة الجِديدة!","Ta3alu ne3mel 7afla fe beit 7amaya we 7amaty fe elweekend 3ashan ne7tafel belsana elgedida!"),
  // mategy
  E("Vamos começar um negócio juntos em janeiro. (mategy)","ماتيجي نِبدأ بيزنِس (مَشروع) مَعَ بَعض في يَناير.","Mategy nebda2 business (mashru3) ma3a ba3d fe yanayer."),
  E("Vamos encontrar o Karim no escritório às 9:30. (mategy)","ماتيجي نِقابِل كَريم في المَكتَب الساعة تِسعة ونُص.","Mategy ne2abel Karim fe elmaktab elsa3a tes3a we nos."),
  E("Vamos tentar de novo, talvez dê certo! (mategy)","ماتيجي نِحاوِل تاني، يِمكِن تُظبُط!","Mategy ne7awel tany, yemken tozbot!"),
  E("Vamos vender este carro e comprar outro em 2027! (mategy)","ماتيجي نِبيع العربية دي ونِشتِري واحدة تانية في 2027!","Mategy nebi3 el3arabeya di we neshtery wa7da tanya fe 2027!"),
  // exemplos da Apostila 2 pp.45-46
  E("Vamos fazer pizza! (ta3ala, para homem)","تَعالى نِعمِل بيتزا!","Ta3ala ne3mel pizza!","Apostila 2 p.45"),
  E("Vamos comprar um refrigerante! (ta3ali, para mulher)","تَعالي نِشتِري حاجة ساقعة!","Ta3ali neshtery 7aga sa23a!","Apostila 2 p.45"),
  E("Vamos visitar a Fátima! (mategu, para várias pessoas)","ماتيجوا نِزور فاطِمة!","Mategu nezur Fatma!","Apostila 2 p.45"),
  E("Você gostaria de beber chá? (m)","تِحِب تِشرَب شاي؟","Te7eb teshrab shay?","Apostila 2 p.46"),
  E("Sim, gostaria.","أيوة، أحِب.","Aywa, a7eb.","Apostila 2 p.46"),
  E("Não, não gostaria.","لا، ماحِبِش.","La2, ma7ebesh.","Apostila 2 p.46"),
];

const R = (pt, ar, arabizi) => ({ pt, ar, arabizi });
const leitura = [
  { id:"lei-47-ahmed-e-mostafa-celulares-apostila2", title:"Diálogo · Ahmed e Mostafa — موبايلين (Apostila 2 p.43)", src:"Apostila 2 p.43", items:[
    R("Ahmed: Mostafa, por que você está com dois celulares?","أحمَد: مُصطَفى، انتَ ليه مَعاك موبايلين؟","Ahmed: Mostafa, enta leh ma3ak mobaylein?"),
    R("Mostafa: Tem um que funciona e o outro não funciona, mas quero consertá-lo porque eu o uso às vezes.","مُصطَفى: فيه واحِد شَغال والتاني مِش شَغال، بَس عايز أصَلَحُه عَشان بَستَخدِمُه ساعات.","Mostafa: Fih wa7ed sha8al we eltany mesh sha8al, bas 3aeiz assala7o 3ashan basta5demo sa3at."),
    R("Você conhece alguém bom que conserte celulares?","تِعرَف حَد كويس بيصَلَح موبايلات؟","Te3raf 7ad kowayes beissala7 mobaylat?"),
    R("Ahmed: Sim, tem uma loja pequena ao lado de casa que conserta celulares; o preço deles é bom e eles terminam rápido.","أحمَد: آه، فيه مَحَل صُغَيَر جَنب البيت بيصَلَح موبايلات وسِعرُهُم حِلو وبيخَلَصوا بِسُرعة.","Ahmed: Ah, fih ma7al so8ayar ganb elbeit beissala7 mobaylat we se3rohom 7elw we bei5alasu beisor3a."),
    R("Mostafa: Muito bom, vou lá ver a loja daqui a pouco.","مُصطَفى: كويس أوي، هَروح وأشوف المَحَل كَمان شوية.","Mostafa: Kowayes awi, haru7 we ashuf elma7al kaman shewaya."),
  ]},
  { id:"lei-48-ramy-e-a-mae-apostila2", title:"Diálogo · Ramy e a mãe — حُط اللِعَب في أوضتَك (Apostila 2 p.44)", src:"Apostila 2 p.44", items:[
    R("A mãe: Ramy, você não pode colocar a comida no chão assim!","الأُم: رامي، ماينفَعش تُحُط الأكل عَلى الأرض كِدة!","El om: Ramy, mayenfa3sh to7ot elakl 3ala elard keda!"),
    R("Ramy: Desculpa, mamãe. Vou colocá-la na geladeira agora.","رامي: أنا آسِف يا ماما. أنا هَحُطُه في التَلاجة دِلوقتي.","Ramy: Ana asef ya mama. Ana ha7oto fe eltalaga delua2ty."),
    R("A mãe: E coloca o lixo no cesto!","الأُم: وحُط الزِبالة في الباسكِت!","El om: We 7ot elzebala fe elbasket!"),
    R("Ramy: Está bem, mamãe. Mais alguma coisa?","رامي: حاضِر يا ماما، حاجة تانية؟","Ramy: 7ader ya mama, 7aga tanya?"),
    R("A mãe: Sim, você tem que colocar os brinquedos no seu quarto. Não pode deixar os brinquedos na sala!","الأُم: أيوة، لازِم تُحُط اللِعَب في أوضتَك. ماينفَعش تِسيب اللِعَب في الصالة!","El om: Aywa, lazem to7ot elle3ab fe odtak. Mayenfa3sh tessib elle3ab fe elsala!"),
    R("Ramy: Está bem, mamãe, vou colocar os brinquedos no quarto e arrumar a sala também.","رامي: حاضِر يا ماما، هَحُط اللِعَب في الأوضة وهَرَوَق الصالة كَمان.","Ramy: 7ader ya mama, ha7ot elle3ab fe eloda we haraua2 elsala kaman."),
    R("A mãe: Muito bem, meu querido.","الأُم: شاطِر يا حَبيبي.","El om: Shater ya 7abiby."),
  ]},
];

const C = (eu, m, f, ele, ela, nos, voces, eles) => {
  const k = ["Eu","Você (m)","Você (f)","Ele","Ela","Nós","Vocês","Eles/Elas"]; const v = [eu,m,f,ele,ela,nos,voces,eles];
  return Object.fromEntries(k.map((x,i)=>[x,{ar:v[i][0],arabizi:v[i][1]}]));
};
const verbos = [
  { id:"verbo-sab", pt:"deixar", ar:"يِسيب", arabizi:"yessib", grupo:"rotina",
    nota:"Apostila 2 p.44 (أنا بَسيب) + tabela completa da p.81. Ex.: ماينفَعش تِسيب اللِعَب في الصالة! (mayenfa3sh tessib elle3ab fe elsala). Imperativo: سيب / سيبي / سيبوا (sib / siby / sibu).",
    conj:C(["أنا بَسيب","Ana bassib"],["انتَ بتسيب","Enta betssib"],["انتي بتسيبي","Enty betssiby"],["هوَ بيسيب","Howa beissib"],["هيَ بتسيب","Heya betssib"],["إحنا بنسيب","E7na benssib"],["انتوا بتسيبوا","Entu betssibu"],["هُما بيسيبوا","Homa beissibu"]) },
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
for (const { from, ...f } of familia) { if (B.familia.some(x => x.id === f.id || norm(x.arabizi) === norm(f.arabizi))) log.push("skip familia " + f.id); else { B.familia.push(f); log.push("+ familia " + f.id); } }
for (const l of leitura) { if (B.leitura.some(x => x.id === l.id)) log.push("skip leitura " + l.id); else { B.leitura.push(l); log.push("+ leitura " + l.id); } }
for (const [id, a, b] of ptFix) { const v = B.vocab.find(x => x.id === id); if (v && v.pt === a) { v.pt = b; log.push("~ " + id); } }
B.version = DATE;
B.baseadoEm = "Aulas até 103 (2026-12-18) · Apostila nível básico · Apostila 2 pp.1-46 (sem gabarito ainda: diálogo Amir e o pai p.42 e exercícios em branco das pp.45-46) · cards do site";
fs.writeFileSync(P("bank.js"), hdr + JSON.stringify(B, null, 1) + ";\n");

let h = fs.readFileSync(P("card-vocabulario.html"), "utf8");
for (const it of [...vocab, ...familia.map(f => ({ ...f, cat: "familia" }))]) {
  if (h.includes(`arabizi:${JSON.stringify(it.arabizi)}`)) { log.push("card skip " + it.arabizi); continue; }
  const k = h.indexOf(`"${it.cat}": {`); if (k < 0) throw new Error("no cat " + it.cat);
  const at = h.indexOf("items: [", k) + "items: [".length;
  h = h.slice(0, at) + `\n        {pt:${JSON.stringify(it.pt + " — " + it.from)}, ar:${JSON.stringify(it.ar)}, arabizi:${JSON.stringify(it.arabizi)}},` + h.slice(at);
  log.push("card " + it.cat + " + " + it.arabizi);
}
for (const [id, a, b, az] of ptFix) { const o = h.match(new RegExp('\\{pt:' + JSON.stringify(a).replace(/[()]/g, "\\$&") + '(?=, ar:"[^"]*", arabizi:' + JSON.stringify(az) + ')')); if (o) { h = h.replace(o[0], "{pt:" + JSON.stringify(b)); log.push("card ~ " + id); } else log.push("card ~ NÃO ACHOU " + id); }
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
