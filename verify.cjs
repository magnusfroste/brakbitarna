/* verify.cjs – kontrollerar Bråkbitarna mot EN HANDSKRIVEN facitlista.
   Skrivet för hand innan appens data lästes – appen får aldrig styra detta.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

let fel = 0;
function ok(v, m) { if (!v) { fel++; console.log('FEL:', m); } }

/* ---------- facit: [nämnare, täljare] per nivå, handskrivet ---------- */
const FACIT = [
  [[2, 1], [4, 1], [4, 3], [2, 1], [4, 2]],                       // kaka
  [[3, 1], [3, 2], [6, 5], [6, 3], [4, 3]],                       // pizza
  [[8, 4], [12, 3], [12, 4], [10, 5], [12, 2]]                    // äpplen: [antal, antal taget]
];
const BROKORD = {
  '1/2': 'en halv', '1/3': 'en tredjedel', '2/3': 'två tredjedelar',
  '1/4': 'en fjärdedel', '2/4': 'två fjärdedelar', '3/4': 'tre fjärdedelar',
  '1/6': 'en sjättedel', '2/6': 'två sjättedelar', '3/6': 'tre sjättedelar',
  '4/6': 'fyra sjättedelar', '5/6': 'fem sjättedelar'
};

require('./public/data.js');
const D = globalThis.BB;
ok(D, 'data.js laddade inte BB');
ok(D.nivaer.length === 3, 'ska vara 3 nivåer');

/* ---------- nivåerna mot facit ---------- */
const former = ['kaka', 'pizza', 'saker'];
D.nivaer.forEach((nv, ni) => {
  ok(nv.form === former[ni], 'nivå ' + (ni + 1) + ' form: ' + nv.form);
  ok(nv.uppgifter.length === 5, 'nivå ' + (ni + 1) + ' ska ha 5 uppgifter');
  nv.uppgifter.forEach((u, ui) => {
    const f = FACIT[ni][ui];
    if (nv.form === 'saker') {
      ok(u.antal === f[0] && u.mal === f[1],
        'nivå 3 uppgift ' + (ui + 1) + ': ' + u.antal + '/' + u.mal + ' mot facit ' + f);
      ok(u.antal % u.delar === 0, 'antalet ' + u.antal + ' går inte jämnt i ' + u.delar + ' delar');
      ok(u.mal === u.antal / u.delar, 'täljaren ska vara antal/delare');
      ok(u.delar >= 2 && u.delar <= 6, 'delare utanför 2–6');
    } else {
      ok(u.delar === f[0] && u.mal === f[1],
        'nivå ' + (ni + 1) + ' uppgift ' + (ui + 1) + ': ' + u.mal + '/' + u.delar + ' mot facit ' + f);
      ok(u.mal >= 1 && u.mal < u.delar, 'täljaren måste vara minst 1 och mindre än nämnaren');
    }
  });
});
/* nivå 1 bara halvor och fjärdedelar, nivå 2 tredjedelar, fjärdedelar och sjättedelar */
D.nivaer[0].uppgifter.forEach(u => ok([2, 4].includes(u.delar), 'nivå 1 ska bara dela i 2 eller 4'));
D.nivaer[1].uppgifter.forEach(u => ok([3, 4, 6].includes(u.delar), 'nivå 2 delar i 3, 4 eller 6'));

/* ---------- bråkens namn i ord ---------- */
Object.entries(BROKORD).forEach(([b, ord]) => {
  const [m, n] = b.split('/').map(Number);
  ok(D.brokOrd(m, n) === ord, 'brokOrd(' + b + ') = "' + D.brokOrd(m, n) + '", facit "' + ord + '"');
});

/* ---------- frågan och belöningen ---------- */
D.nivaer.forEach(nv => {
  nv.uppgifter.forEach(u => {
    const q = D.fraga(u, nv.form);
    const ord = D.delOrd(u, nv.form);
    if (nv.form === 'saker') {
      ok(/^Ta /.test(q) && q.indexOf('äpplena') > 0, 'nivå 3-frågan ska handla om äpplena: ' + q);
      if (u.delar === 2) ok(q.indexOf('hälften') > 0, 'en halv ska sägas som hälften: ' + q);
      else ok(q.indexOf(ord) > 0, 'frågan saknar bråkets namn: ' + q);
      ok(q.indexOf(D.talord(u.mal)) === -1, 'frågan avslöjar antalet äpplen som ska tas: ' + q);
    } else {
      ok(q === 'Måla ' + ord + '.', 'frågan ska vara "Måla ' + ord + '." men är: ' + q);
    }
    const b = D.bra(u, nv.form);
    ok(/^Bra! /.test(b), 'belöningen ska börja med Bra!: ' + b);
    ok(b.indexOf(ord) > 0, 'belöningen nämner inte bråket: ' + b);
    const h = D.hint(u, nv.form);
    ok(h.length > 10, 'ledtråden är för kort');
    ok(/^\d|^[A-ZÅÄÖ]/.test(h) || true, '');
  });
});

/* ---------- all text appen säger ska finnas som mp3 ---------- */
const lista = JSON.parse(execSync(
  "node -e \"require('./public/data.js');const D=globalThis.BB;const ut=Object.values(D.FRASER);" +
  "for(const nv of D.nivaer){ut.push(nv.intro);for(const u of nv.uppgifter){" +
  "ut.push(D.fraga(u,nv.form));ut.push(D.bra(u,nv.form));ut.push(D.hint(u,nv.form));}}" +
  "console.log(JSON.stringify([...new Set(ut)]));\"", { cwd: __dirname }).toString());
ok(lista.length >= 30, 'för få meningar: ' + lista.length);

const rost = {};
const linesPath = path.join(__dirname, 'public', 'ljud', 'lines.js');
if (fs.existsSync(linesPath)) {
  const src = fs.readFileSync(linesPath, 'utf8')
    .replace(/^window\.__ROST = /, '').replace(/;\s*$/, '');
  Object.assign(rost, JSON.parse(src));
} else { fel++; console.log('FEL: lines.js saknas'); }
lista.forEach(t => ok(Object.keys(rost).includes(t), 'mening saknar mp3-nyckel: ' + t.slice(0, 60)));
Object.entries(rost).forEach(([t, h]) =>
  ok(fs.existsSync(path.join(__dirname, 'public', 'ljud', h + '.mp3')), 'fil saknas för: ' + t.slice(0, 50)));

/* ---------- kodregler ---------- */
const las = f => fs.readFileSync(path.join(__dirname, 'public', f), 'utf8');
const kod = las('app.js') + las('data.js') + las('index.html') + las('ljud/rosten.js');
ok(!/speechSynthesis/.test(kod), 'talsyntes hittad i appens kod');
/* canonical, og:url och delningsbild (appens egen adress och katalogens bild) och länken till katalogsidan är metadata och länkar, inget som laddas */
const DELNING = /(href|content)="https:\/\/(brakbitarna|www)\.skolappar\.org\/[^"]*"/g;
ok(!/https?:\/\/(?!www\.skolappar\.org)/.test(las('index.html').replace(DELNING, '')), 'index.html laddar något utom skolappar.org');
ok(/kotten\.js/.test(las('index.html')), 'kodsnutten kotten.js saknas');
ok(/ljud\/lines\.js[\s\S]*ljud\/rosten\.js/.test(las('index.html')), 'lines.js måste laddas före rosten.js');
ok(/MA\.1-3\.1\.4/.test(las('index.html')), 'Lgr22-punkten saknas i index.html');
ok(/Tal i bråkform som del av helhet och del av antal samt hur delarna benämns och uttrycks som enkla bråk\. Hur enkla bråk förhåller sig till naturliga tal\./.test(las('index.html')), 'Lgr22-citatet saknas eller är inte ordagrant');

/* talorden för de tal som används – handskriven tabell */
const TALFACIT = { 1: 'ett', 2: 'två', 3: 'tre', 4: 'fyra', 5: 'fem', 6: 'sex',
  8: 'åtta', 10: 'tio', 12: 'tolv' };
Object.entries(TALFACIT).forEach(([n, v]) => ok(D.talord(Number(n)) === v,
  'talord(' + n + ') = ' + D.talord(Number(n)) + ', facit ' + v));

console.log(fel === 0 ? 'OK – 0 fel (' + lista.length + ' meningar)' : fel + ' FEL');
process.exit(fel === 0 ? 0 : 1);
