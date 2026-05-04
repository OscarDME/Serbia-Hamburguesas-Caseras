// lib/copy.js
// Jedini izvor istine za CEO vidljivi tekst na landing stranici.
// Svaki string koji korisnik može da pročita na ekranu MORA biti ovde.

export const copy = {
  metadata: {
    title: "101 Domaćih Burgera | Digitalni Kuvar",
    description:
      "Digitalni kuvar sa receptima za domaće burgere. 101 lak, sočan i preukusan recept da napraviš neodoljive burgere kod kuće.",
  },

  promoBar: {
    text: "Specijalna ponuda na ograničeno vreme",
    icon: "flame",
  },

  hero: {
    eyebrow: "Digitalni kuvar sa receptima za domaće burgere",
    headline: {
      pre: "101 domaći burger da",
      accent: "oduvaš sve kod kuće",
    },
    subheadline:
      "Otkrij lake, sočne i brutalno ukusne recepte za neodoljive burgere bez previše cimanja, bez bacanja para i bez oslanjanja na brzu hranu.",
    paragraph:
      "Pretvori svaki obrok u poseban trenutak uz jednostavne i ukusne ideje, savršene za uživanje sa porodicom i društvom.",
    stats: [
      { value: "101", label: "ukusna ideja" },
      { value: "Domaće", label: "sa ukusom restorana" },
    ],
    bullets: [
      "101 različit recept",
      "Sočni i laki burgeri",
      "Pristupačni i obični sastojci",
      "Varijante sa junetinom, piletinom i još mnogo toga",
      "Idealno za večere i sedeljke",
      "Domaći ukus restoranskog kvaliteta",
    ],
    cta: "ŽELIM SVOJIH 101 BURGERA",
    trust: [
      { icon: "lock", text: "Trenutni pristup" },
      { icon: "mail", text: "Stiže ti na mejl" },
      { icon: "card", text: "Sigurno plaćanje" },
    ],
    image: "/hero-mockup.webp",
    imageAlt: "Paket 101 Domaćih Burgera - Digitalni kuvar",
    badge: "101 ukusna ideja",
  },

  story: {
    eyebrow: "Vrhunska hrana ne mora da se naručuje izvana",
    headline: {
      pre: "Ne moraš da izlaziš iz kuće da bi uživao u",
      accent: "stvarno savršenom burgeru",
    },
    paragraphs: [
      {
        text: "Ponekad problem nije to što nismo gladni… problem je što nam fali ideja kako da spremimo nešto sočno, drugačije i sa onim ukusom koji te tera da tražiš još.",
        style: "default",
      },
      {
        text: "Spremljeno kod kuće sa neodoljivim ukusom",
        style: "bold-accent",
      },
    ],
    painsTitle: "Kad ponestane ideja ili opcija, dešava se sledeće:",
    pains: [
      "Na kraju uvek spremaš jedno te isto",
      "Burgeri ti ispadnu suvi ili bezukusni",
      "Ne znaš kako da ukombinuješ soseve, sireve i priloge",
      "Naručuješ brzu hranu kada si komotno mogao da skuvaš nešto kod kuće",
      "Ostaješ bez ideja za večeru ili za vikend",
    ],
    bridge:
      "Tajna je u jasnim receptima, ukusnim kombinacijama i lakim koracima, kako bi se svaki burger pretvorio u nešto zaista posebno.",
    image: "/chef-hamburguesas.webp",
    imageAlt: "Domaći burger, spreman za posluženje",
  },

  steps: {
    eyebrow: "Samo 3 koraka do vrhunskog užitka kod kuće",
    headline: {
      pre: "Konačno lak način da spremiš",
      accent: "neodoljive domaće burgere",
      post: "za celu porodicu",
    },
    subheadline:
      "Uživaj u sočnim, lakim i preukusnim receptima, bez izlaska iz kuće, bez komplikovanja i bez ponavljanja istih jela.",
    paragraph:
      "Sve što treba da uradiš je da izabereš recept, ispratiš par prostih koraka i uživaš u klopi koju će svi tražiti repete.",
    items: [
      {
        number: "01",
        title: "Izaberi burger za svaku priliku",
        body: "Od brze večere preko nedelje do vikenda sa porodicom – imaćeš preukusne ideje da spremiš nešto drugačije, a da ne razmišljaš mnogo.",
      },
      {
        number: "02",
        title: "Spremi domaće recepte pune ukusa",
        body: "Prati jednostavne kombinacije mesa, piletine, sireva, soseva i priloga kako bi napravio sočne burgere sa onim pravim domaćim šmekom.",
      },
      {
        number: "03",
        title: "Uživaj u hrani koja okuplja sve",
        body: "Posluži neodoljive burgere kod kuće i pretvori svaki obrok u sjajan trenutak za deljenje sa porodicom ili prijateljima.",
      },
    ],
    cta: "ŽELIM SVOJIH 101 BURGERA",
    trust: [
      { icon: "lock", text: "Trenutni pristup" },
      { icon: "mail", text: "Stiže ti na mejl" },
      { icon: "card", text: "Sigurno plaćanje" },
    ],
  },

  benefits: {
    eyebrow: "Više ukusa, manje truda",
    headline: {
      pre: "Šta se menja kad imaš",
      accent: "101 ideju",
      post: "za spremanje burgera kod kuće",
    },
    subheadline:
      "Prestani da vrtiš jedno te isto i pretvori svaki obrok u nešto domaće, ukusno i lako za posluženje.",
    items: [
      {
        title: "Nikad ne ostaješ bez ideja",
        body: "Uvek ćeš imati drugačiji recept da na brzinu spremiš nešto ukusno bez mozganja.",
        icon: "sparkles",
      },
      {
        title: "Posebniji obroci",
        body: "Pretvori običnu večeru u vrhunsko gastro iskustvo koje ćeš podeliti sa najbližima.",
        icon: "heart",
      },
      {
        title: "Više ukusa bez izlaska",
        body: "Spremaj sočne, domaće burgere sa kombinacijama koje imaju ukus pravog restorana.",
        icon: "home",
      },
      {
        title: "Bez komplikacija",
        body: "Prosti recepti, pristupačni sastojci i koraci koje svako može da isprati.",
        icon: "zap",
      },
      {
        title: "Opcije za svaku priliku",
        body: "Od brze večere do lenjog vikenda kod kuće ili okupljanja sa društvom.",
        icon: "users",
      },
      {
        title: "Kraj napadima gladi za nečim dobrim",
        body: "Kad ti se prijede nešto brutalno dobro, možeš sam da ga napraviš, a ne da čekaš dostavu.",
        icon: "utensils",
      },
    ],
    closing: {
      pre: "Sa ovim kuvarom, spremanje burgera kod kuće prestaje da bude dosadno i postaje lak način da",
      accent: "razmaziš sve nečim stvarno ukusnim.",
    },
  },

  features: {
    eyebrow: "Sve što ti treba da uneseš raznolikost u burgere",
    headline: {
      pre: "101 domaći burger, da bi svaki obrok pretvorio u nešto",
      accent: "neodoljivo",
    },
    subheadline:
      "Praktični kuvar za spremanje sočnih, raznovrsnih i ukusnih burgera, bez stresa, sa opcijama za različite ukuse, trenutke i želje.",
    items: [
      {
        emoji: "🍔",
        eyebrow: "Po tvom ukusu",
        title: "Burgeri za svaku želju",
        body: "Otkrij klasične, kremaste, hrskave, pikantne, jake ili laganije recepte i biraj tačno ono što ti se jede tog dana.",
      },
      {
        emoji: "👨‍🍳",
        eyebrow: "Korak po korak",
        title: "Priprema bez greške",
        body: "Prati laka uputstva kako da složiš svaki burger, bez nagađanja oko količina, kombinacija ili redosleda pripreme.",
      },
      {
        emoji: "🥬",
        eyebrow: "Sastojci",
        title: "Različiti sastojci i kombinacije",
        body: "Koristi junetinu, piletinu, sireve, slaninu, povrće, pečurke, avokado, kisele krastavčiće i priloge da bi napravio potpuno nove ukuse.",
      },
      {
        emoji: "🔥",
        eyebrow: "Više ukusa",
        title: "Sosevi i posebni dodaci",
        body: "Daj svojim burgerima karakter pomoću domaćih preliva, kremastih soseva, BBQ, senfa, začina i onih sitnica koje prave razliku.",
      },
      {
        emoji: "🏡",
        eyebrow: "Za društvo",
        title: "Ideje za okupljanja i vikende",
        body: "Spremi burgere koji su savršeni za deljenje sa porodicom, dočekivanje prijatelja ili samo za bolji ručak kod kuće.",
      },
      {
        emoji: "🚚",
        eyebrow: "Bez dostave",
        title: "Više ukusa bez čekanja kurira",
        body: "Utoli glad kod kuće uz recepte koji su bogati, domaći i mnogo bolji od onoga što bi naručio usput.",
      },
    ],
    cta: "ŽELIM SVOJIH 101 BURGERA",
    trust: [
      { icon: "lock", text: "Trenutni pristup" },
      { icon: "mail", text: "Stiže ti na mejl" },
      { icon: "card", text: "Sigurno plaćanje" },
    ],
  },

  carouselSection: {
    eyebrow: "Laki recepti za uživanje kod kuće",
    headline: {
      pre: "Ukusni domaći burgeri u",
      accent: "lakim i praktičnim varijantama",
    },
    images: [
      { src: "/carousel/slide-1.webp", alt: "Sočan domaći burger, serviran na dasci" },
      { src: "/carousel/slide-2.webp", alt: "Burger sa slaninom i topljenim sirom" },
      { src: "/carousel/slide-3.webp", alt: "Raznovrsni domaći burgeri" },
      { src: "/carousel/slide-4.webp", alt: "Proces pripreme burgera" },
    ],
    chips: [
      "BRZA PRIPREMA",
      "PRISTUPAČNI SASTOJCI",
      "DOMAĆI UKUS",
      "IDEALNO ZA DRUŠTVO",
    ],
    forYouTitle: "„101 Domaćih Burgera“ je za tebe, ako:",
    forYou: [
      {
        title: "Želiš da spremiš nešto ukusno bez cimanja:",
        body: "laki recepti stvoreni da napraviš brutalne burgere a da ne provedeš sate u kuhinji.",
      },
      {
        title: "Tražiš brze ideje za klopu kod kuće:",
        body: "praktične opcije za dane kada ti se jede nešto ukusno, ali ti se ne razmišlja šta da kuvaš.",
      },
      {
        title: "Voliš da ugodiš porodici ili društvu:",
        body: "sočni, domaći i preukusni burgeri za zajedničke večere, vikende ili sedeljke.",
      },
      {
        title: "Želiš raznovrsnost bez komplikovanih recepata:",
        body: "kombinacije sa mesom, piletinom, sirevima, sosevima, povrćem i prilozima da ne jedete stalno isto.",
      },
      {
        title: "Više voliš domaći ukus od dostave:",
        body: "spremaj kod kuće bogate, praktične i mnogo ukusnije burgere čim ti padne na pamet.",
      },
    ],
    cta: "ŽELIM SVOJIH 101 BURGERA",
    trust: [
      { icon: "lock", text: "Trenutni pristup" },
      { icon: "mail", text: "Stiže ti na mejl" },
      { icon: "card", text: "Sigurno plaćanje" },
    ],
    a11yPrev: "Prethodni recept",
    a11yNext: "Sledeći recept",
    a11yDot: "Idi na recept",
  },

  bonuses: {
    eyebrow: "Uključeni bonusi na ograničeno vreme",
    headline: {
      pre: "Ako kupiš",
      accent: "101 Domaćih Burgera",
      post: ", dobijaš i ove poklone",
    },
    intro:
      "Dopuni svoje burgere praktičnim vodičima za pravljenje domaćih soseva i preliva, koji dižu na viši nivo apsolutno svaki recept.",
    items: [
      {
        badge: "🎁 BONUS 1",
        title: "Vodič za domaće soseve",
        body: "Laki recepti za pravljenje kremastih, BBQ, pikantnih i preukusnih soseva koji će tvoje burgere učiniti još boljim.",
        priceLabel: "Specijalna vrednost:",
        priceValue: "Uključeno besplatno",
        image: "/bonuses/bono-salsas.webp",
        imageAlt: "Vodič za domaće soseve",
      },
      {
        badge: "🎁 BONUS 2",
        title: "Vodič za domaće prelive",
        body: "Nauči da praviš praktične i ukusne prelive koji savršeno idu uz burgere, krompiriće, salate i domaća jela.",
        priceLabel: "Specijalna vrednost:",
        priceValue: "Uključeno besplatno",
        image: "/bonuses/bono-aderezos.webp",
        imageAlt: "Vodič za domaće prelive",
      },
    ],
    outro: {
      pre: "Sa ovim bonusima moći ćeš da dodaš svojim burgerima onaj šmek koji običan recept pretvara u",
      accent: "nešto stvarno posebno.",
    },
    cta: "ŽELIM SVOJIH 101 BURGERA",
    trust: [
      { icon: "lock", text: "Trenutni pristup" },
      { icon: "mail", text: "Stiže ti na mejl" },
      { icon: "card", text: "Sigurno plaćanje" },
    ],
  },

  recap: {
    eyebrow: "Sve je uključeno uz jedan pristup",
    headline: {
      pre: "Sve što dobijaš da bi spremao",
      accent: "neodoljive domaće burgere",
    },
    subheadline:
      "Glavni kuvar i dodatni vodiči da zaokružiš burgere ukusnim sosevima, prelivima i ludim kombinacijama.",
    paragraph: "Danas ne moraš mnogo da razmišljaš da bi počeo",
    body: "Dobićeš pristup praktičnoj kolekciji recepata i ideja za spremanje sočnih, domaćih i lakih burgera, zajedno sa dodatnim resursima koji svakom obroku daju onaj 'wow' efekat.",
    highlight:
      "✨ Uključuje glavni kuvar sa receptima i specijalne bonuse za unapređenje tvojih kulinarskih remek-dela",
    cta: "ŽELIM SVOJIH 101 BURGERA",
    trust: [
      { icon: "lock", text: "Trenutni pristup" },
      { icon: "mail", text: "Stiže ti na mejl" },
      { icon: "card", text: "Sigurno plaćanje" },
    ],
  },

  testimonials: {
    eyebrow: "Utisci ljudi koji vole da kuvaju kod kuće",
    headline: {
      pre: "Pogledaj šta kažu oni koji već spremaju",
      accent: "vrhunske domaće burgere",
    },
    subheadline:
      "Prave priče ljudi koji su hteli više ideja, više ukusa i bolje obroke, a da ne zavise stalno od dostave.",
    items: [
      {
        name: "Jelena L.",
        role: "Kuva za porodicu",
        avatar: "/testimonials/avatar-1.webp",
        quote:
          "Oduševljena sam jer više ne pravim uvek isti burger. Sada imam ideje kako da svaki put budu drugačiji i mnogo ukusniji kod kuće.",
      },
      {
        name: "Marko P.",
        role: "Idealno za vikende",
        avatar: "/testimonials/avatar-2.webp",
        quote:
          "Kombinacije soseva i priloga kidaju. Burgeri su mi postali kao iz restorana, ali napravljeni u mojoj kuhinji.",
      },
      {
        name: "Ana R.",
        role: "Više ukusa, manje dostave",
        avatar: "/testimonials/avatar-3.webp",
        quote:
          "Kupila sam kuvar jer sam htela da smanjim naručivanje brze hrane. Sad kad nam se prijede tako nešto, mi očas posla bacimo burgere na tiganj.",
      },
      {
        name: "Nikola M.",
        role: "Prosti i praktični recepti",
        avatar: "/testimonials/avatar-4.webp",
        quote:
          "Recepti se prate bez problema. Ne moraš da budeš nikakav majstor, samo odabereš ideju i začas imaš top klopu.",
      },
      {
        name: "Milica G.",
        role: "Savršeno za okupljanja",
        avatar: "/testimonials/avatar-5.webp",
        quote:
          "Super mi je što ima za svakog po nešto. Napravili smo veče burgera sa društvom i svi su tražili repete.",
      },
    ],
    cta: "ŽELIM SVOJIH 101 BURGERA",
    trust: [
      { icon: "lock", text: "Trenutni pristup" },
      { icon: "mail", text: "Stiže ti na mejl" },
      { icon: "card", text: "Sigurno plaćanje" },
    ],
    starsAlt: "5 od 5 zvezdica",
  },

  finalCta: {
    eyebrow: "🔥 Specijalna ponuda na ograničeno vreme",
    headline: {
      pre: "Preuzmi",
      accent: "101 Domaćih Burgera",
      post: "sa uključenim bonusima",
    },
    subheadline:
      "Spremaj sočne, lake i neverovatno ukusne burgere kod kuće, sa praktičnim receptima za večeru, vikende, okupljanja i napade gladi.",
    badge: "🎁 Uključuje kuvar + bonus poklone",
    productName: {
      pre: "101 Domaćih",
      accent: "Burgera",
    },
    productTagline:
      "Laki, ukusni i praktični recepti za spremanje burgera sa restoranskim ukusom.",
    bullets: [
      "Glavni kuvar sa 101 idejom za domaće burgere",
      "Klasični, kremasti, hrskavi, pikantni i bogati recepti",
      "Varijante sa junetinom, piletinom, sirom, slaninom, povrćem i prilozima",
      "Uputstva korak po korak za kuvanje bez komplikacija",
      "Bonus 1: Vodič za domaće soseve",
      "Bonus 2: Vodič za domaće prelive",
      "Ideje za brze večere, vikende i sedeljke sa društvom",
      "Trenutni pristup digitalnom kuvaru",
    ],
    closing: {
      pre: "Idealno ako želiš da jedeš vrhunski bez oslanjanja na dostavu:",
      body: "imaćeš praktične ideje da spremiš sočne burgere kod kuće i podeliš ih sa porodicom ili društvom.",
    },
    priceOldLabel: "Stara cena:",
    priceOld: "3.490 din",
    priceNote: "Ponuda važi danas",
    priceNow: "990",
    priceCurrency: "din",
    priceFooter: "Trenutni digitalni pristup glavnom proizvodu i uključenim bonusima.",
    urgency: "Poslednji primerci po specijalnoj ceni",
    discountPct: "82%",
    discountLabel: "POPUST",
    button: "DA, ŽELIM 101 BURGERA",
    trust: [
      { icon: "lock", text: "Sigurno plaćanje" },
      { icon: "mail", text: "Pristup preko mejla" },
      { icon: "zap", text: "Trenutna isporuka" },
    ],
    imageAlt: "Paket 101 Domaćih Burgera sa uključenim bonusima",
  },

  faq: {
    eyebrow: "Često postavljana pitanja",
    headline: {
      pre: "Odgovaramo na tvoja pitanja, pre nego što počneš sa",
      accent: "domaćim burgerima",
    },
    subheadline:
      "Evo najčešćih odgovora u vezi sa kuvarom, bonusima i pristupom proizvodu.",
    items: [
      {
        q: "Kako ću dobiti recepte?",
        a: "Nakon što završiš plaćanje, dobićeš digitalni pristup receptima na mejl koji si koristio prilikom kupovine.",
      },
      {
        q: "Mogu li da ih čitam preko telefona?",
        a: "Da. Možeš da pristupiš sa telefona, tableta ili računara. Treba ti samo internet da bi otvorio materijale.",
      },
      {
        q: "Da li moram da budem majstor u kuhinji?",
        a: "Ne. Recepti su osmišljeni tako da budu laki, praktični i jasni, čak i ako nemaš puno iskustva u kuvanju.",
      },
      {
        q: "Šta tačno uključuje kupovina?",
        a: "Uključuje glavni digitalni kuvar „101 Domaćih Burgera“, kao i specijalne bonuse – vodiče za domaće soseve i prelive.",
      },
      {
        q: "Da li su recepti komplikovani?",
        a: "Ne. Ideja je da možeš da napraviš brutalne burgere kod kuće bez teških procesa i sastojaka koje je nemoguće naći.",
      },
      {
        q: "Kada mogu da počnem?",
        a: "Možeš da počneš čim dobiješ pristup. Samo izabereš recept i pratiš korake.",
      },
    ],
    cta: "ŽELIM SVOJIH 101 BURGERA",
    trust: [
      { icon: "lock", text: "Sigurno plaćanje" },
      { icon: "mail", text: "Trenutni pristup" },
      { icon: "burger", text: "Uključeni bonusi" },
    ],
  },

  closing: {
    eyebrow: "Počni već danas u svojoj kuhinji",
    headline: {
      pre: "Napravi svoje prve",
      accent: "domaće burgere",
      post: "već ove nedelje",
    },
    paragraph:
      "Uzmi kuvar, izaberi svoj prvi burger i pretvori svaki obrok u sjajan trenutak za deljenje.",
    cta: "ŽELIM SVOJIH 101 BURGERA",
    whatsapp: "Piši nam na WhatsApp",
    imageAlt: "Domaći burger, spreman za posluženje",
  },

  footer: {
    brand: "Crearis",
    tagline: "Digitalni kuvar sa receptima za domaće burgere",
    rightsPrefix: "©",
    rightsSuffix: "Crearis. Sva prava zadržana.",
    disclaimer:
      "Ovaj sajt nije povezan, sponzorisan, niti odobren od strane Facebooka, niti ga je Facebook pregledao i podržao na bilo koji način. Facebook je registrovani zaštitni znak kompanije Meta Platforms, Inc.",
  },
};