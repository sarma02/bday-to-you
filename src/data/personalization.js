/**
 * CENTRAL PERSONALISATION FILE
 * -----------------------------------------------------------------------------
 * Edit the placeholder values below with your real personal details, messages,
 * and letters. No personal dialogue, memories, or proposal wording have been
 * invented — everything personal is clearly marked for you to customise.
 */

export const PERSONALIZATION = {
  projectTitle: 'Unakkaga Seidha Chinna Ulagam',
  herName: 'Keerthi',
  herNickname: 'Mademm jii',
  yourName: 'Sarma',
  birthdayDate: 'December 23',
  birthdayYear: '2026', // Optional — e.g. '2026'

  // Chapter 3: The First Message (editable placeholder messages)
  firstMessageThread: [
    {
      id: 'm1',
      sender: 'you',
      text: 'Neenga ECE thana',
      time: '5.20pm',
    },
    {
      id: 'm2',
      sender: 'her',
      text: 'aama neenga yaaru ',
      time: '6.00pm',
    },
    {
      id: 'm3',
      sender: 'you',
      text: 'Na raghuvarman',
      time: '—',
    },
    {
      id: "m4",
      sender: 'her',
      text: 'Atha ea enta solringaaa ',
      time: '—',
    }
    
    ,
  ],

  // Chapter 4: The Confession (editable card)
  confession: {
    heading: 'Unkitta Sonna Andha Nimisham',
    subheading: 'Manasula irundhadha velila sonna naal',
    body: 'Naana edhum sollala , ni enta ketutaa , enna love panriya nu , athan chance nu ennoda love ah unta solliten , anaiku ellamey sonnen , na epdi en family ellam , ellathayum ni porumaya keta ,na yarunu theriyatha podhu kooda ni athellam keta , aana ni enta i love you nu sonna pathiyaaa athuu avlo azhaguuuu , na life la marakkavey maatennnn',
    signature: '— sarma',
  },

  // Chapter 5: One Month of Waiting (30 days represented softly & warmly)
  waitingMonth: {
    totalDays: 30,
    caption:
      'Oru maasam wait panna sollirundha. Daily pesi pesi, konjam konjama close aagi, nalla feeling oda wait panna naatkal.',
  },

  // Chapter 9: Birthday Celebration & Letter
  birthday: {
    shortMessage: 'Happy Birthday Keerthii! Indha varusham unakku romba happy-aa, azhaga irukkanum.',
    letterTitle: 'Unakkaga Oru Birthday Letter',
    letterGreeting: 'Hey Keerthii,',
    letterParagraphs: [
      'En life la enaku ni romba mukkiyamm , na enna venalum solluven game than unna vida perusu nu but antha game , laptop , parents , anna , ellathayum thaandi unna mela vechiten ',
      'Un kooda irukkum pothu unmaya sirikiren mademm , ennulla therla enaku ni na evlo pudikkum',
      'Unna epavumeyy mela vachi paakanum mademm athan en aasa , yaarukagavum unna keela vitra koodathu , ni epavumeyy mela irukkanum , unna keela paathavanga kooda unna mela paakanum antha mathiri na unna top la nippatuvennnnn mademmmm  , periya sorry mademm ennala gift ethum kudukka mudiyala , ennala anga varavum mudiyala manichiru mademm plsss uhh',
    ],
    letterSignOff: 'Always love oda,',
    letterSignature: 'sarma',
  },

  // Chapter 11: Moonlit Proposal Letter & Question
  proposal: {
    letterTitle: 'Indha Nilaa Velichathula',
    letterGreeting: 'Hey Keerthiii,',
    letterParagraphs: [
      'athavathuu , na unna college la thanni kudikkum pothu paathen paatha udaneyy ni than en life uh nu la decide pannala , sight than adichen , aana poga poga unna romba pudikka start aagiruchii , unnoda behaviour , un walking style ellamey enna attract pannuchii , so enaku unna romba pudichiruchi solla pona na yaarukum ivlo efforts la potu ethum panna maaten , apo na un voice kooda ketathu illa , enaku unna pathi ethuvum theriyathuu apolam , aana reason eyy illama enaku unna pudichi pochii , sollanum na innum neraya solluven apro mukkiyamana onnu ellathayum vidaa azhagana onnu un kannuuu athula tha nalla vilunthuten apo vilunthavan ipo varaikum enthirikkala , na unna romba love panren mademm jii',
      'un kooda irukkum pothu unmaya sirikrenn mademm , ennanula therla enaku ni naa avlo pudikkum , un kooda irukkum pothu ellamey azhaga irukku naneyy azhaga irukkanna pathukoyenn hehe , apdii un koodavey irunthu un koodavey vaazhnthu un koodavey poiranum avlodhann , so namma porathuku munnadi evlo jolly ah irukka mudiyumo avlo jolly ah irukka porom ',
    ],
    letterSignOff: 'Eppovum un kooda,',
    letterSignature: 'sarma',
    questionHeading: 'En Manasula Irundhu Oru Kelvi',
    questionText: 'En kooda sernthu thungurathuku , sanda podrathuku , konjurathuku , kai pudichi nadakrathuku , sernthu life ah enjoy panrathuku , neraya love panrathuku epavum en kooda iruppiya mademmmmmm jiiiiiiiii',
    responseButtons: {
      yes: 'Aama, eppovum ❤️',
      talk: 'Aama, eppovum ❤️ (unaku oreyy option thann no escape 😌)',
    },
    yesCelebrationTitle: 'Idhu Nammakku Oru Pudhu Start',
    yesCelebrationText:
      'Apro enna un bday enjoy pannu mademm jii unaku pudichaaa mathiri enjoy pannu i love you so much. happy bdayy mademm JII',
    talkResponseTitle: 'Idhu Nammakku Oru Pudhu Start',
    talkResponseText:
      'Apro enna un bday enjoy pannu mademm jii unaku pudichaaa mathiri enjoy pannu i love you so much. happy bdayy mademm JII '
  },
};

/**
 * Ordered list of connected scenes in the single continuous experience.
 */
export const CHAPTERS = [
  {
    id: 'entrance',
    number: 0,
    label: 'Start',
    title: 'Unakkaga Seidha Chinna Ulagam',
    subtitle: 'Un birthday December 23-kaga special-aa ready panna oru chinna garden.',
    mood: 'day',
    actionLabel: 'Ulla Va',
  },
  {
    id: 'firstSight',
    number: 1,
    label: 'First Sight',
    title: 'First Time Paathappo',
    subtitle:
      'College la first time unna paathappo, nee andha azhagana yellow-orange dress pottirundha. Adhu innum nalla nyabagam irukku.',
    mood: 'day',
    actionLabel: 'Adhuku Apram',
  },
  {
    id: 'growingFeelings',
    number: 2,
    label: 'Feelings',
    title: 'Konjam Konjama Pudikka Aarambichadhu',
    subtitle:
      'Unna paatha apram feelings konjam konjama valandhuchu. 2–3 maasam kalichu dhaan message panna dhairiyam vandhuchu.',
    mood: 'sunset',
    actionLabel: 'Adhuku Apram',
  },
  {
    id: 'firstMessage',
    number: 3,
    label: 'First Msg',
    title: 'First Message',
    subtitle: 'Kadaisiya unakku message anuppinen. Neeyum reply panna. Anga irundhu dhaan ellaam start aachu.',
    mood: 'sunset',
    actionLabel: 'Adhuku Apram',
  },
  {
    id: 'confession',
    number: 4,
    label: 'Confession',
    title: 'Manasula Irundhadha Sonnadhu',
    subtitle: 'Enakku un mela irundha feelings-aa unkitta open-aa sonna nimisham.',
    mood: 'sunset',
    actionLabel: 'Adhuku Apram',
  },
  {
    id: 'waitingMonth',
    number: 5,
    label: 'Oru Maasam',
    title: 'Oru Maasam Wait',
    subtitle:
      'Nee oru maasam wait panna sonna. Aana appavum daily pesikittu irundhom — friends madhiri, illana adhuku konjam melayum.',
    mood: 'sunset',
    actionLabel: 'Adhuku Apram',
  },
  {
    id: 'finallyUs',
    number: 6,
    label: 'Namma',
    title: 'Kadaisiya Onna Serndhom',
    subtitle: 'Oru maasam kalichu, unakkum en mela feelings irukku nu sonna. Adhula irundhu ellame romba nalla pogudhu.',
    mood: 'day',
    actionLabel: 'Namma Memories Paakalam',
  },
  {
    id: 'memories',
    number: 7,
    label: 'Memories',
    title: 'Namma Memory Garden',
    subtitle: 'Endha photo frame-aa venaalum tap panni kitta paaru.',
    mood: 'day',
    actionLabel: 'Birthday-ku Polaam',
  },
  {
    id: 'birthday',
    number: 8,
    label: 'Birthday',
    title: 'Happy Birthday!',
    subtitle: 'Cake kitta poi candles-aa tap pannu, apram un birthday letter-aa open pannu.',
    mood: 'birthday',
    actionLabel: 'Night-aa Maarudha Paaru',
  },
  {
    id: 'proposalTransition',
    number: 9,
    label: 'Maalai',
    title: 'Konjam Konjama Raathiri Aagudhu',
    subtitle: 'Adhe garden ippo amaithiyaa, nilaa velichathula maarudhu.',
    mood: 'night',
    actionLabel: 'Gazebo-kku Polaam',
  },
  {
    id: 'proposal',
    number: 10,
    label: 'Proposal',
    title: 'Indha Nilaa Velichathula',
    subtitle: 'Gazebo keezha unakkaga oru chinna kelvi wait pannudhu.',
    mood: 'night',
    actionLabel: 'Letter-aa Padi',
  },
  {
    id: 'finalCelebration',
    number: 11,
    label: 'Eppovum',
    title: 'Nammoda Chinna Ulagam',
    subtitle: 'En kooda indha ellaa chapter-um nadandhu vandhadhuku thanks.',
    mood: 'night',
    actionLabel: 'Thirumba Start Pannalam',
  },
];
