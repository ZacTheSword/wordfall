/* ----- Bounty: target words that build a multiplier ----- */
const BOUNTY_MAX = 3;                    // bounties up at once
const BOUNTY_STEP = 10000;               // at the start, a new one every 10s until there are 3
const BOUNTY_GAP = 4000;                 // a replacement arrives 4s after one is claimed or lost
const BOUNTY_LIFE = 45000;               // each lasts 45s (a bit longer on Slow, a bit shorter on Fast)
const BOUNTY_BIAS = 0.3;                 // share of pieces dealt straight out of a bounty word
const BOUNTY_X = { 3: 2, 4: 3, 5: 4 };   // the claiming word scores ×2, ×3 or ×4
const BOUNTY_UP = { 3: 0.5, 4: 0.5, 5: 1 }, BOUNTY_DOWN = 0.5;  // the run's multiplier: up per claim, down per miss
const BOUNTY_WORDS = ('cat dog sun sea tea ten net pin tin ant art arm ear eat oak oar ore owl rat red hat hen hot ice leg lid map mat men nap nut oil '
  + 'one pan pen pet pie pot ram ran rod sat set sit sky son tan tap tar toe ton top toy war wet win yes age air and are ash ate bat bed bee big bus '
  + 'can cap car cow cup cut den dot dry end eye fan far fin fit fly fog fun gas gem hit hop hug hut ink lap lay let lie lip log low man mud nod not '
  + 'now oat old out own pad paw pay pea pit pop rib rid rip rob row rub run sad saw say see she sip tag the tie tip too two use van web wig yet zoo '
  + 'star rain tree moon fire wind snow sand ship shoe shop sing song soap seat team tent test time tone town wave word work year area east nest note '
  + 'open race read rest ring road rock rose rule salt seed send show side sign silk slow soft stem step stop tail tale tape that then this tide tile '
  + 'trap trim tune twin vote wait walk wall want warm wash wear west wide wild wine wing wish wolf wood yard lane last late lead lean line lion list '
  + 'lone long lost loud love mail main mane mark meal meat melt mild mint mist more most moth name near neat need nine nose note once only oven pain '
  + 'pair park part past path peak pear pine pink plan play plot poem pond pool port post rate real rent rice rich ride rise root rope rush sail sale '
  + 'seal shed shot sink site skin slip snap soil some soon sore spin spot stay suit swan tank task tear tend than toad torn tour tray true '
  + 'stone heart smile earth water toast train trail paint plant point print sheet shirt shore short sight slate smart snake south space spare '
  + 'spark spent spine sport stage stain stair stand start steam steel store storm story sweet table taste teeth tiger title tower trade treat '
  + 'trend trust truth beach brain bread chair chest clean close cloud coast dream drink ocean other paper party peace pearl plane plate pride '
  + 'reach ready river roast round salad scale scene seven shade shape share shine sleep slice smoke sound stare steal stick still sting straw '
  + 'teach these thing think three tired twist water wheel white world worth write').split(' ').filter((w, i, a) => w.length >= 3 && w.length <= 5 && DICT.has(w) && a.indexOf(w) === i);
