// Categories and character types.
// Every page belongs to one category. Characters also have one or more types (the first one is the main type).
// To move a character to another type, change its line in TYPE_OF below (or edit the page on the site).

export const CATS = {
  character: { key: "character", path: "characters", name: "Characters", one: "Character", color: "#F2A900", ink: "#231942",
    blurb: "Gods and goddesses, heroes and kings, sages, demons and the creatures of the stories." },
  event: { key: "event", path: "events", name: "Events", one: "Event", color: "#D62839", ink: "#fff",
    blurb: "The great happenings of the myths: wars, contests, curses and the churning of the ocean." },
  object: { key: "object", path: "objects", name: "Objects & weapons", one: "Object or weapon", color: "#0E7C86", ink: "#fff",
    blurb: "Divine weapons, magic jewels, flying chariots and other treasures." },
  place: { key: "place", path: "places", name: "Places", one: "Place", color: "#2A8C55", ink: "#fff",
    blurb: "Kingdoms, forests, rivers, mountains and the worlds of the gods." },
  text: { key: "text", path: "texts", name: "Texts", one: "Text", color: "#B8336A", ink: "#fff",
    blurb: "The books the stories come from: the Vedas, the epics and the Puranas." },
  festival: { key: "festival", path: "festivals", name: "Festivals", one: "Festival", color: "#F47216", ink: "#231942",
    blurb: "Diwali, Holi, Navaratri and the other great festivals, and the stories behind them." }
};
export const CAT_ORDER = ["character", "event", "object", "place", "text", "festival"];

export const TYPES = {
  deity: { key: "deity", path: "gods", name: "Gods & goddesses", one: "God or goddess", color: "#F2A900", ink: "#231942",
    blurb: "The devas and devis: Shiva, Vishnu, Durga, Lakshmi, Indra, Agni and many more." },
  avatar: { key: "avatar", path: "avatars", name: "Avatars", one: "Avatar", color: "#1F5FBF", ink: "#fff",
    blurb: "The forms in which Vishnu comes down to earth, from Matsya the fish to Kalki." },
  hero: { key: "hero", path: "heroes", name: "Heroes & warriors", one: "Hero or warrior", color: "#C7431C", ink: "#fff",
    blurb: "The fighters and champions of the Ramayana and the Mahabharata." },
  royal: { key: "royal", path: "royals", name: "Kings & queens", one: "King, queen or royal", color: "#7E3A9C", ink: "#fff",
    blurb: "Rulers, queens, princes and princesses of the ancient kingdoms." },
  sage: { key: "sage", path: "sages", name: "Sages & gurus", one: "Sage or guru", color: "#C46A00", ink: "#fff",
    blurb: "Rishis, teachers, priests and storytellers, with their curses and their wisdom." },
  asura: { key: "asura", path: "asuras", name: "Asuras & rakshasas", one: "Asura or rakshasa", color: "#8C1C13", ink: "#fff",
    blurb: "Demons, giants and shape-shifters, from Ravana to Mahishasura, and a few good ones too." },
  creature: { key: "creature", path: "creatures", name: "Creatures & divine beings", one: "Creature or divine being", color: "#2F7A2A", ink: "#fff",
    blurb: "Vanaras, nagas, divine birds and animals, apsaras and gandharvas." },
  mortal: { key: "mortal", path: "mortals", name: "Mortals & devotees", one: "Mortal or devotee", color: "#7A5A3C", ink: "#fff",
    blurb: "Ordinary people of the stories: friends, servants, charioteers and devotees." },
  group: { key: "group", path: "groups", name: "Groups & families", one: "Group", color: "#3E5578", ink: "#fff",
    blurb: "Families, clans, armies and sets: the Pandavas, the Kauravas, the Navagraha and more." }
};
export const TYPE_ORDER = ["deity", "avatar", "hero", "royal", "sage", "asura", "creature", "mortal", "group"];

// slug: "main-type other-types"
export const TYPE_OF = {
  // Gods and goddesses
  shiva: "deity", vishnu: "deity", brahma: "deity", ganesha: "deity", durga: "deity", parvati: "deity", sati: "deity",
  lakshmi: "deity", saraswati: "deity", kartikeya: "deity", indra: "deity royal", vayu: "deity", radha: "deity", kali: "deity",
  yama: "deity", agni: "deity", surya: "deity", ganga: "deity", kamadeva: "deity", rati: "deity", yogamaya: "deity",
  yamuna: "deity", ashvins: "deity", bhumi: "deity", dhanvantari: "deity", brihaspati: "deity sage", shachi: "deity royal",
  vishvakarma: "deity", tulsi: "deity", bhairava: "deity", ayyappa: "deity", manasa: "deity", varuna: "deity",
  chandra: "deity", budha: "deity", aditi: "deity", aruna: "deity", saranyu: "deity", shani: "deity", mangala: "deity",
  kubera: "deity royal", daksha: "deity", virabhadra: "deity", "tara-wife-of-brihaspati": "deity",
  // Avatars
  matsya: "avatar", kurma: "avatar", varaha: "avatar", narasimha: "avatar", vamana: "avatar", kalki: "avatar", mohini: "avatar",
  parashurama: "avatar sage hero", rama: "avatar hero royal", krishna: "avatar deity hero", balarama: "avatar hero",
  // Heroes and warriors
  hanuman: "hero creature deity", sita: "hero deity royal", arjuna: "hero", bhima: "hero", yudhishthira: "hero royal",
  nakula: "hero", sahadeva: "hero", draupadi: "hero royal", karna: "hero royal", abhimanyu: "hero", iravan: "hero",
  ghatotkacha: "hero asura", bhishma: "hero", drona: "hero sage", ashwatthama: "hero", lakshmana: "hero", bharata: "royal hero",
  shatrughna: "hero", lava: "hero", kusha: "hero royal", satyaki: "hero", dhrishtadyumna: "hero", shikhandi: "hero",
  ekalavya: "hero", barbarika: "hero", savitri: "hero royal", babruvahana: "hero royal", kritavarma: "hero",
  kripa: "hero sage", vrishasena: "hero", "lakshmana-kumara": "hero", bhurishravas: "hero", pradyumna: "hero",
  samba: "hero", aniruddha: "hero", kichaka: "hero", "chanura-and-mushtika": "hero",
  // Kings, queens and royals
  dasharatha: "royal", kausalya: "royal", kaikeyi: "royal", sumitra: "royal", janaka: "royal sage", urmila: "royal",
  mandavi: "royal", shrutakirti: "royal", kushadhvaja: "royal", sunayana: "royal", sagara: "royal", bhagiratha: "royal",
  yudhajit: "royal", shanta: "royal", ugrasena: "royal", kamsa: "royal", vasudeva: "royal", devaki: "royal", rohini: "royal",
  rukmini: "royal", satyabhama: "royal hero", jambavati: "royal", subhadra: "royal", pandu: "royal", kunti: "royal",
  chitrangada: "royal", shantanu: "royal", satyavati: "royal", "chitrangada-kuru-king": "royal", vichitravirya: "royal",
  amba: "royal", ambika: "royal", ambalika: "royal", madri: "royal", shalya: "royal hero", dhritarashtra: "royal",
  gandhari: "royal", duryodhana: "royal hero", dushasana: "royal hero", vikarna: "royal hero", yuyutsu: "royal hero",
  duhshala: "royal", jayadratha: "royal hero", bahlika: "royal hero", shakuni: "royal", virata: "royal", sudeshna: "royal",
  "uttara-prince": "royal hero", "uttara-princess": "royal", parikshit: "royal", janamejaya: "royal", drupada: "royal",
  jarasandha: "royal", shishupala: "royal", rukmi: "royal", bhagadatta: "royal hero", kuntibhoja: "royal", susharma: "royal",
  nala: "royal", damayanti: "royal", dushyanta: "royal", "bharata-emperor": "royal", yayati: "royal", devayani: "royal",
  puru: "royal", nahusha: "royal", pururavas: "royal", satyavan: "royal", harishchandra: "royal", trishanku: "royal",
  mandhata: "royal", rantideva: "royal", shibi: "royal", ambarisha: "royal", muchukunda: "royal", kalayavana: "royal",
  paundraka: "royal", "shalva-king-of-saubha": "royal", dantavakra: "royal", bhishmaka: "royal", satrajit: "royal",
  revati: "royal", guha: "royal", prithu: "royal", "kartavirya-arjuna": "royal", manu: "royal", ila: "royal",
  sukanya: "royal", dhruva: "royal mortal", vajra: "royal", shakuntala: "royal",
  // Sages and gurus
  valmiki: "sage", vyasa: "sage", narada: "sage", parashara: "sage", garga: "sage", sandipani: "sage", lomaharshana: "sage",
  durvasa: "sage", dhaumya: "sage", markandeya: "sage", vaishampayana: "sage", ugrashravas: "sage", shuka: "sage",
  kanva: "sage", shukra: "sage", kacha: "sage", astika: "sage", dadhichi: "sage", bhrigu: "sage", kashyapa: "sage",
  ashtavakra: "sage", chyavana: "sage", jamadagni: "sage", kapila: "sage", yajnavalkya: "sage", gargi: "sage",
  maitreyi: "sage", "uddalaka-aruni": "sage", "satyakama-jabala": "sage", vishvamitra: "sage royal", vasishtha: "sage",
  "gautama-maharishi": "sage", shatananda: "sage", rishyashringa: "sage", jabali: "sage", bharadvaja: "sage", atri: "sage",
  anasuya: "sage", agastya: "sage", lopamudra: "sage royal", sharabhanga: "sage", sutikshna: "sage", matanga: "sage",
  pulastya: "sage", vishrava: "sage", "nara-narayana": "sage deity", swayamprabha: "sage", vedavati: "sage",
  shambuka: "sage mortal", "four-kumaras": "sage group",
  // Asuras and rakshasas
  ravana: "asura royal", kumbhakarna: "asura", indrajit: "asura hero", vibhishana: "asura royal", mandodari: "asura royal",
  shurpanakha: "asura", kaikesi: "asura", tataka: "asura", maricha: "asura", subahu: "asura", viradha: "asura", khara: "asura",
  dushana: "asura", akampana: "asura", kabandha: "asura", dundubhi: "asura", mayavi: "asura", simhika: "asura",
  lankini: "asura", trijata: "asura", "sarama-ramayana": "asura", akshayakumara: "asura", jambumali: "asura",
  prahasta: "asura", atikaya: "asura", malyavan: "asura", sumali: "asura royal", lavanasura: "asura", mayasura: "asura",
  ahiravana: "asura royal", putana: "asura", shakatasura: "asura", trinavarta: "asura", vatsasura: "asura",
  "baka-crane-demon": "asura", aghasura: "asura", dhenukasura: "asura", pralambasura: "asura", arishtasura: "asura",
  keshi: "asura", vyomasura: "asura", narakasura: "asura royal", banasura: "asura royal", shambara: "asura",
  usha: "asura royal", chitralekha: "asura", mahishasura: "asura", prahlada: "asura royal mortal", hiranyakashipu: "asura royal",
  hiranyaksha: "asura", holika: "asura", bali: "asura royal", bhasmasura: "asura", "rahu-and-ketu": "asura",
  diti: "deity", vritra: "asura", tarakasura: "asura", andhaka: "asura", jalandhara: "asura", tripurasura: "asura",
  "madhu-and-kaitabha": "asura", "shumbha-and-nishumbha": "asura", raktabija: "asura", "chanda-and-munda": "asura",
  "sunda-and-upasunda": "asura", hidimbi: "asura", hidimba: "asura", bakasura: "asura", sharmishtha: "asura royal",
  // Creatures and divine beings
  nandi: "creature", garuda: "creature", shesha: "creature", kaliya: "creature", jatayu: "creature hero",
  jambavan: "creature royal", sugriva: "creature royal", vali: "creature royal", kesari: "creature", anjana: "creature",
  angada: "creature hero", "tara-ramayana": "creature royal", ruma: "creature", sushena: "creature", nila: "creature hero",
  "nala-ramayana": "creature", "mainda-and-dvivida": "creature", dadhimukha: "creature", sampati: "creature",
  mainaka: "creature", surasa: "creature", takshaka: "creature", vasuki: "creature", airavata: "creature",
  kamadhenu: "creature", "jaya-and-vijaya": "creature", tilottama: "creature", menaka: "creature", urvashi: "creature",
  gajendra: "creature mortal", kuvalayapida: "creature", "kadru-and-vinata": "creature", nalakubara: "creature",
  "shankhachuda-yaksha": "creature", ulupi: "creature royal", matali: "creature", makardhwaja: "creature hero",
  sulochana: "creature royal",
  // Mortals and devotees
  manthara: "mortal", sumantra: "mortal", "shravana-kumara": "mortal", shabari: "mortal", kubja: "mortal", sudama: "mortal",
  daruka: "mortal", "jara-hunter": "mortal", adhiratha: "mortal", "radha-mother-of-karna": "mortal", sanjaya: "mortal",
  uddhava: "mortal", akrura: "mortal", nanda: "mortal", yashoda: "mortal", vidura: "mortal", ajamila: "mortal",
  ahalya: "mortal", kripi: "mortal", nachiketa: "mortal", renuka: "mortal deity",
  // Groups and families
  kauravas: "group royal", pandavas: "group hero", upapandavas: "group hero", "warriors-of-the-kurukshetra-war": "group hero",
  yadavas: "group", vanara: "group creature", nagas: "group creature", apsaras: "group creature", gandharvas: "group creature",
  matrikas: "group deity", navadurga: "group deity", mahavidyas: "group deity", navagraha: "group deity",
  saptarishi: "group sage", dashavatara: "group avatar", ashtabharya: "group royal", gopis: "group mortal",
  "rakshasa-warriors-of-lanka": "group asura",
  // Big batch: gods, goddesses and avatars
  dattatreya: "avatar deity", hayagriva: "avatar", "buddha-avatar": "avatar",
  jagannatha: "deity", venkateswara: "deity", ardhanarishvara: "deity", nataraja: "deity", lalita: "deity", chamunda: "deity",
  annapurna: "deity", shitala: "deity", narmada: "deity", ushas: "deity", rudra: "deity", mitra: "deity", savitr: "deity",
  prajapati: "deity", tvashtar: "deity", chitragupta: "deity", chhaya: "deity", meenakshi: "deity royal",
  valli: "deity", devasena: "deity",
  adityas: "group deity", vasus: "group deity", maruts: "group deity", yakshas: "group creature",
  rakshasas: "group asura", "daityas-and-danavas": "group asura", nivatakavachas: "group asura", "asti-and-prapti": "group royal",
  "kumbha-and-nikumbha": "group asura",
  // Big batch: creatures
  vetala: "creature", kirtimukha: "creature", makara: "creature", uchchaihshravas: "creature", nandini: "creature",
  sharabha: "creature", mushika: "creature", rambha: "creature",
  // Big batch: sages
  shaunaka: "sage", maitreya: "sage", uttanka: "sage", upamanyu: "sage", shvetaketu: "sage", marichi: "sage", angiras: "sage",
  arundhati: "sage", vibhandaka: "sage", jaimini: "sage", shringi: "sage", jaratkaru: "sage", bhringi: "sage",
  "jada-bharata": "sage royal", "vishvarupa-son-of-tvashtar": "sage",
  // Big batch: kings and queens
  dilipa: "royal", raghu: "royal", aja: "royal", indumati: "royal", ikshvaku: "royal", kuru: "royal", pratipa: "royal",
  devapi: "royal sage", "uparichara-vasu": "royal", yadu: "royal", vena: "royal", nimi: "royal", nriga: "royal",
  uttanapada: "royal", shatarupa: "mortal", himavan: "royal deity", mena: "royal", dhrishtaketu: "royal hero",
  kalindi: "royal deity", nagnajiti: "royal",
  // Big batch: devotees
  kannappa: "mortal",
  // Big batch: asuras
  virochana: "asura royal", kayadhu: "asura", kalanemi: "asura", namuchi: "asura", mura: "asura", gajasura: "asura",
  durgamasura: "asura", surapadman: "asura royal", kirmira: "asura"
};
