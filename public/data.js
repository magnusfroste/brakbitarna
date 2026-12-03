/* Bråkbitarna – data och ALL text appen SÄGER, inklusive ihopsatta meningar.
   generate.py läser denna fil med node och plockar ut exakt samma strängar som
   appen kommer att tala, så varje mening får en mp3-fil. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var EN = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio',
    'elva', 'tolv', 'tretton', 'fjorton', 'femton'];
  var TIA = ['', '', 'tjugo', 'trettio', 'fyrtio', 'femtio', 'sextio', 'sjuttio', 'åttio', 'nittio'];

  function talord(n) {
    n = Math.round(n);
    if (n < 0 || n > 99) return String(n);
    if (n < 16) return EN[n];
    var t = Math.floor(n / 10), e = n % 10;
    return TIA[t] + (e ? EN[e] : '');
  }

  /* räknarord: en del, två delar (inte "ett") */
  function rakn(n) { return n === 1 ? 'en' : talord(n); }

  /* bråkets namn i ord: 1/2 = en halv, 3/4 = tre fjärdedelar */
  var NAMN = { 2: 'halv', 3: 'tredjedel', 4: 'fjärdedel', 6: 'sjättedel' };
  function brokOrd(mal, delar) {
    var bas = NAMN[delar];
    if (delar === 2) return mal === 1 ? 'en halv' : 'en hel';
    if (mal === 1) return 'en ' + bas;
    return talord(mal) + ' ' + bas + 'ar';
  }

  /* bråket som TAS i en uppgift: nivå 3 tar en del av ett antal, alltså 1/delar */
  function delOrd(u, form) {
    if (form === 'saker') {
      return u.delar === 2 ? 'hälften' : brokOrd(1, u.delar);
    }
    return brokOrd(u.mal, u.delar);
  }

  /* form: 'kaka' (rektangel), 'pizza' (cirkel) eller 'saker' (rad av äpplen) */
  var nivaer = [
    {
      nr: 1, namn: 'Nivå 1', form: 'kaka',
      intro: 'Nivå 1. Måla de delar som bråket visar.',
      uppgifter: [
        { delar: 2, mal: 1 }, { delar: 4, mal: 1 }, { delar: 4, mal: 3 },
        { delar: 2, mal: 1 }, { delar: 4, mal: 2 }
      ]
    },
    {
      nr: 2, namn: 'Nivå 2', form: 'pizza',
      intro: 'Nivå 2. Pizzan är delad i fler bitar. Måla rätt antal.',
      uppgifter: [
        { delar: 3, mal: 1 }, { delar: 3, mal: 2 }, { delar: 6, mal: 5 },
        { delar: 6, mal: 3 }, { delar: 4, mal: 3 }
      ]
    },
    {
      nr: 3, namn: 'Nivå 3', form: 'saker',
      intro: 'Nivå 3. Ta en del av äpplena.',
      uppgifter: [
        { antal: 8, delar: 2, mal: 4 }, { antal: 12, delar: 4, mal: 3 },
        { antal: 12, delar: 3, mal: 4 }, { antal: 10, delar: 2, mal: 5 },
        { antal: 12, delar: 6, mal: 2 }
      ]
    }
  ];

  /* frågan som skrivs och läses upp */
  function fraga(u, form) {
    if (form === 'saker') {
      return 'Ta ' + delOrd(u, form) + ' av äpplena.';
    }
    return 'Måla ' + brokOrd(u.mal, u.delar) + '.';
  }

  /* belöningsrepliken */
  function bra(u, form) {
    if (form === 'saker') {
      return 'Bra! ' + delOrd(u, form) + ' av ' + talord(u.antal) + ' äpplen är ' +
        talord(u.mal) + '.';
    }
    return 'Bra! ' + rakn(u.mal) + ' av ' + talord(u.delar) + ' delar är ' +
      brokOrd(u.mal, u.delar) + '.';
  }

  /* ledtråd efter två överskjutningar – byggs bara av uppgiftens egna tal */
  function hint(u, form) {
    if (form === 'saker') {
      return 'Ta ' + talord(u.mal) + ' äpplen. Det är ' + delOrd(u, form) + ' av ' +
        talord(u.antal) + '.';
    }
    return 'Måla ' + rakn(u.mal) + ' av ' + talord(u.delar) + ' delar.';
  }

  var FRASER = {
    start: 'Måla de delar som bråket visar.',
    forFatt: 'Det är för få. Måla fler.',
    forManga: 'Det är för många. Ta bort en bit.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Du kan bråk!'
  };

  G.BB = {
    nivaer: nivaer, FRASER: FRASER, talord: talord, rakn: rakn, brokOrd: brokOrd, delOrd: delOrd,
    fraga: fraga, bra: bra, hint: hint, ANTAL: 15
  };
})();
