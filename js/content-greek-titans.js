// Greek primordial gods and Titans.
const THEOG = "Hesiod, Theogony.";
const WD = "Hesiod, Works and Days.";
const IL = b => "Homer, Iliad, Book " + b + ".";
const OD = b => "Homer, Odyssey, Book " + b + ".";
const APOL = b => "Apollodorus, Library (Bibliotheca), Book " + b + ".";
const OVID = b => "Ovid, Metamorphoses, Book " + b + ".";
const GANTZ = "Timothy Gantz, Early Greek Myth: A Guide to Literary and Artistic Sources (Johns Hopkins University Press, 1993).";

export const GREEK_TITANS = [
{
  slug: "gaia", name: "Gaia", devanagari: "Γαῖα", translit: "Gaîa", tradition: "Greek",
  tagline: "Primordial goddess of the Earth, mother of the Titans",
  body: `
**Gaia** (Ancient Greek: Γαῖα, "earth") is the Earth itself, one of the very first beings to exist. In Hesiod's account she came into being just after Chaos.[1]
She gave birth to [[Uranus]], the sky, and with him became the mother of the Titans, the Cyclopes and the Hundred-Handed giants. She is the great ancestor of almost all the gods.
## Infobox
Other names: Ge, Mother Earth
Roman equivalent: Terra, Tellus
Type: Primordial deity
## Family tree
Note: Gaia came into being after Chaos and had no parents.
Spouse: [[Uranus]]; Pontus (the sea); Tartarus
Children: [[Uranus]]; the Titans, including [[Cronus]], [[Rhea]], [[Themis]], [[Mnemosyne]], Oceanus and Hyperion; the Cyclopes; the Hundred-Handed giants; Nereus (with Pontus); [[Typhon]] (with Tartarus)
## Legends
### The first beings
First came Chaos, then broad-breasted Gaia, then Tartarus and [[Eros]]. Gaia gave birth on her own to [[Uranus]], the starry sky, to cover her on all sides.[1]
### Revolt against Uranus
[[Uranus]] hated his children and pushed them back inside the earth. In pain, Gaia made a great sickle and asked her sons for help. Only the youngest Titan, [[Cronus]], agreed.[1]
### Helping Zeus
Gaia advised [[Rhea]] to hide the baby [[Zeus]] in Crete, and later told Zeus to free the Cyclopes and the Hundred-Handed giants to win the war against the Titans.[1]
### Mother of Typhon
Angry at the defeat of the Titans, Gaia bore the monster [[Typhon]] to challenge Zeus.[1]
## Stories appeared in
* Hesiod, Theogony
* Homeric Hymn 30, to Earth, Mother of All
* Aeschylus, Eumenides (as the first owner of the oracle at Delphi)
## History of worship
Gaia received offerings as the giver of crops and of life. The oracle at Delphi was said to have belonged to her before it passed to [[Apollo]]. Today her name is used for the "Gaia hypothesis", the idea of the Earth as a single living system.
## Related characters
* [[Uranus]], her son and husband
* [[Cronus]] and [[Rhea]], her children
* [[Typhon]], her monstrous son
## References
1. ${THEOG}
2. Aeschylus, Eumenides.
`},
{
  slug: "uranus", name: "Uranus", devanagari: "Οὐρανός", translit: "Ouranós", tradition: "Greek",
  tagline: "Primordial god of the sky, overthrown by his son Cronus",
  body: `
**Uranus** (Ancient Greek: Οὐρανός, "sky"), also spelled Ouranos, is the sky personified. He was born from [[Gaia]], the earth, and became her husband.[1]
He was the father of the Titans, but he hated his children and hid them inside the earth. His son [[Cronus]] overthrew him with a sickle.
## Infobox
Roman equivalent: Caelus
Type: Primordial deity
Consort: Gaia
## Family tree
Parents: [[Gaia]] (mother)
Spouse: [[Gaia]]
Children: the Titans, including [[Cronus]], [[Rhea]], [[Themis]], [[Mnemosyne]], Oceanus and Hyperion; the Cyclopes; the Hundred-Handed giants
Note: According to Hesiod, [[Aphrodite]] rose from the sea foam that formed around his severed flesh.
## Legends
### Hiding his children
Uranus disliked the Cyclopes and the Hundred-Handed giants and pushed all his children back into the depths of the earth, causing [[Gaia]] great pain.[1]
### Overthrown by Cronus
When Uranus came to lie with Gaia at night, [[Cronus]] ambushed him with a sickle and wounded him, separating sky from earth. From the drops of his blood that fell on the earth came the Furies and the Giants, and from what fell into the sea came [[Aphrodite]].[1]
## Stories appeared in
* Hesiod, Theogony
* Apollodorus, Library (Book 1)
## History
Uranus had almost no worship. The planet Uranus, discovered in 1781, was named after him, the only planet named after a Greek rather than a Roman god.
## Related characters
* [[Gaia]], his mother and wife
* [[Cronus]], his son who overthrew him
* [[Aphrodite]], born from the sea after his wounding
## References
1. ${THEOG}
2. ${APOL(1)}
`},
{
  slug: "nyx", name: "Nyx", devanagari: "Νύξ", translit: "Nýx", tradition: "Greek",
  tagline: "Primordial goddess of the night",
  body: `
**Nyx** (Ancient Greek: Νύξ, "night") is the goddess of the night, one of the first beings, born from Chaos.[1]
She is the mother of many dark and powerful forces, including [[Hypnos]] (Sleep) and [[Thanatos]] (Death). Even [[Zeus]] was afraid to anger her.
## Infobox
Roman equivalent: Nox
Type: Primordial deity
Abode: A house at the edge of the world, near Tartarus
## Family tree
Parents: Chaos
Spouse: Erebus (darkness)
Children: [[Hypnos]]; [[Thanatos]]; [[Nemesis]]; the [[Moirai]] (in Hesiod); Eris (strife); Aether and Hemera (with Erebus)
## Legends
### Mother of dark powers
Hesiod lists Nyx's children: Doom, Death, Sleep, Dreams, Blame, Woe, the Fates, Retribution, Deceit, Old Age and Strife.[1]
### Night and Day
Nyx and her daughter Hemera (Day) live in the same house at the edge of the world but are never at home together: as one goes out, the other comes in.[1]
### Feared by Zeus
In the Iliad, Hypnos escaped the anger of [[Zeus]] by fleeing to Night, because Zeus did not dare to offend her.[2]
## Stories appeared in
* Hesiod, Theogony
* Homer, Iliad (Book 14)
* Orphic hymns and poems, where she is a great creator goddess
## History of worship
Nyx was rarely worshipped directly, but in Orphic religion she was a very important primeval power.
## Related characters
* [[Hypnos]] and [[Thanatos]], her sons
* [[Nemesis]] and the [[Moirai]], her daughters
* [[Zeus]], who feared her
## References
1. ${THEOG}
2. ${IL(14)}
`},
{
  slug: "cronus", name: "Cronus", devanagari: "Κρόνος", translit: "Krónos", tradition: "Greek",
  tagline: "King of the Titans who swallowed his children",
  body: `
**Cronus** (Ancient Greek: Κρόνος), also spelled Kronos, is the youngest of the Titans and their king. He overthrew his father [[Uranus]] and ruled the world until he was overthrown by his own son, [[Zeus]].[1]
Warned that one of his children would take his place, he swallowed each of them at birth. Despite this dark story, his reign was also remembered as a Golden Age. The Romans identified him with Saturn.
## Infobox
Roman equivalent: Saturn
Type: Titan
Symbols: Sickle
Festivals: Kronia (Athens); Saturnalia (Rome)
Consort: Rhea
Parents: Uranus and Gaia
## Family tree
Parents: [[Uranus]] (father); [[Gaia]] (mother)
Siblings: [[Rhea]]; [[Themis]]; [[Mnemosyne]]; Oceanus; Hyperion; Iapetus and the other Titans
Spouse: [[Rhea]]
Children: [[Hestia]]; [[Demeter]]; [[Hera]]; [[Hades]]; [[Poseidon]]; [[Zeus]]; [[Chiron]] (with Philyra)
## Legends
### Overthrowing Uranus
At [[Gaia]]'s urging, Cronus ambushed his father [[Uranus]] with a sickle and took power.[1]
### Swallowing his children
Cronus learned that one of his children would overthrow him. As each was born, he swallowed it. When [[Zeus]] was born, [[Rhea]] hid him and gave Cronus a stone wrapped in baby clothes, which he swallowed instead.[1]
### Defeat
Grown up, Zeus made Cronus vomit up the stone and his swallowed brothers and sisters. After a ten-year war, the Titans were defeated and shut away in Tartarus.[1]
### The Golden Age
Hesiod says that under Cronus lived a "golden race" of humans who worked without toil and never grew old. Some poets say Cronus later ruled the Isles of the Blessed.[2]
## Stories appeared in
* Hesiod, Theogony and Works and Days
* Pindar, Olympian Ode 2
* Apollodorus, Library (Book 1)
## History of worship
Athens held the Kronia festival in his honour, when masters and slaves feasted together. The Roman Saturnalia was similar, and Saturday is named after Saturn. Cronus is often confused with Chronos, the personification of time, though they are different figures.
## Similar figures
Ruler who fears a prophecy that a child will overthrow him: [[hindu/Kamsa]]
## Related characters
* [[Rhea]], his wife
* [[Zeus]], his son who overthrew him
* [[Uranus]], his father whom he overthrew
* [[Chiron]], his son
## References
1. ${THEOG}
2. ${WD}
`},
{
  slug: "rhea", name: "Rhea", devanagari: "Ῥέα", translit: "Rhéā", tradition: "Greek",
  tagline: "Titaness, mother of the Olympian gods",
  body: `
**Rhea** (Ancient Greek: Ῥέα) is a Titaness, the wife of [[Cronus]] and the mother of six of the great Olympian gods.[1]
She saved her youngest son, [[Zeus]], from being swallowed by his father, making possible the rise of the Olympians. She was often identified with the Anatolian mother goddess Cybele.
## Infobox
Other names: Mother of the Gods
Roman equivalent: Ops
Type: Titan
Symbols: Lions, drum, crown
Consort: Cronus
Parents: Uranus and Gaia
## Family tree
Parents: [[Uranus]] (father); [[Gaia]] (mother)
Siblings: [[Cronus]]; [[Themis]]; [[Mnemosyne]] and the other Titans
Spouse: [[Cronus]]
Children: [[Hestia]]; [[Demeter]]; [[Hera]]; [[Hades]]; [[Poseidon]]; [[Zeus]]
## Legends
### Saving Zeus
Heartbroken at losing five children to her husband, Rhea went to Crete to give birth to [[Zeus]]. She hid him in a cave and gave [[Cronus]] a stone wrapped in swaddling clothes.[1]
### The Curetes
In Crete, armed young men called the Curetes danced and clashed their shields so that Cronus would not hear the baby's cries.[2]
## Stories appeared in
* Hesiod, Theogony
* Apollodorus, Library (Book 1)
* Callimachus, Hymn to Zeus
## History of worship
Rhea had a cult on Crete, and in later times she was worshipped together with Cybele, the "Great Mother", whose priests played drums and cymbals.
## Related characters
* [[Cronus]], her husband
* [[Zeus]], whom she saved
* [[Gaia]], her mother
## References
1. ${THEOG}
2. ${APOL(1)}
`},
{
  slug: "prometheus", name: "Prometheus", devanagari: "Προμηθεύς", translit: "Promētheús", tradition: "Greek",
  tagline: "Titan who stole fire from the gods for humanity",
  body: `
**Prometheus** (Ancient Greek: Προμηθεύς, "forethought") is a Titan who is the great friend of humankind. He stole fire from the gods and gave it to people.[1]
As punishment, [[Zeus]] had him chained to a mountain, where an eagle ate his liver every day, and every night it grew back. He was eventually freed by [[Heracles]]. Some stories say he shaped the first humans out of clay.
## Infobox
Image: Atlas_Typhoeus_Prometheus.png
Caption: Atlas holding up the sky and Prometheus with the eagle; Laconian cup, c. 560–550 BC, Vatican Museums
Image credit: Unknown painter
Type: Titan
Symbols: Fire, fennel stalk
Parents: Iapetus and Clymene
## Family tree
Parents: Iapetus (father); Clymene (mother)
Note: The playwright Aeschylus names his mother as [[Themis]].
Siblings: [[Atlas]]; [[Epimetheus]]; Menoetius
Children: Deucalion
## Legends
### The trick at Mecone
When gods and humans divided a sacrificed ox, Prometheus hid the meat inside the stomach and wrapped the bones in shiny fat. Zeus chose the fat, so humans kept the meat, and from then on the gods received only the bones in sacrifice.[1]
### Stealing fire
Angry, [[Zeus]] took fire away from humans. Prometheus stole it back, hiding it in a hollow fennel stalk. Zeus punished humanity by sending [[Pandora]].[1]
### Chained in the Caucasus
Zeus chained Prometheus to a rock, where an eagle came each day to eat his liver, which grew back each night. After many years, [[Heracles]] shot the eagle and set him free.[2]
### Creator of humans
Later writers say that Prometheus shaped the first humans from clay and water.[3]
## Stories appeared in
* Hesiod, Theogony and Works and Days
* Aeschylus (attributed), Prometheus Bound
* Plato, Protagoras
* Apollodorus, Library (Book 1)
* Ovid, Metamorphoses (Book 1)
## History
Prometheus became a symbol of rebellion and of the gift of knowledge and technology. Mary Shelley subtitled her novel Frankenstein (1818) "The Modern Prometheus", and Percy Shelley wrote the drama Prometheus Unbound (1820).
## Similar figures
Divine trickster punished by being bound: [[norse/Loki]]
Fire given to humanity: [[hindu/Agni]]
## Related characters
* [[Zeus]], who punished him
* [[Epimetheus]] and [[Atlas]], his brothers
* [[Pandora]], sent as punishment for his theft
* [[Heracles]], who freed him
## References
1. ${THEOG}
2. Aeschylus, Prometheus Bound.
3. ${APOL(1)}
4. ${OVID(1)}
`},
{
  slug: "epimetheus", name: "Epimetheus", devanagari: "Ἐπιμηθεύς", translit: "Epimētheús", tradition: "Greek",
  tagline: "Titan of afterthought, husband of Pandora",
  body: `
**Epimetheus** (Ancient Greek: Ἐπιμηθεύς, "afterthought") is a Titan, the brother of [[Prometheus]] ("forethought"). He was known for acting first and thinking later.[1]
Although warned by Prometheus never to accept a gift from [[Zeus]], he accepted [[Pandora]], the first woman, and through her the troubles of the world were released.
## Infobox
Type: Titan
Consort: Pandora
Parents: Iapetus and Clymene
## Family tree
Parents: Iapetus (father); Clymene (mother)
Siblings: [[Prometheus]]; [[Atlas]]; Menoetius
Spouse: [[Pandora]]
Children: Pyrrha
## Legends
### Accepting Pandora
[[Zeus]] sent [[Pandora]] as a gift to Epimetheus. Forgetting his brother's warning, he welcomed her, and her jar of evils was opened.[1]
### Gifts for the animals
In Plato's Protagoras, Epimetheus was given the job of handing out abilities to all creatures. He gave fur, claws, wings and speed to the animals and had nothing left for humans, so [[Prometheus]] had to steal fire and skills for them.[2]
### The flood
His daughter Pyrrha and Prometheus's son Deucalion survived the great flood sent by Zeus and repopulated the earth by throwing stones over their shoulders.[3]
## Stories appeared in
* Hesiod, Works and Days and Theogony
* Plato, Protagoras
* Ovid, Metamorphoses (Book 1)
## History
Epimetheus is a lesser figure, mostly used as a contrast to his wise brother. His name is still used for someone who realises things too late.
## Related characters
* [[Prometheus]], his brother
* [[Pandora]], his wife
* [[Atlas]], his brother
## References
1. ${WD}
2. Plato, Protagoras.
3. ${OVID(1)}
`},
{
  slug: "atlas", name: "Atlas", devanagari: "Ἄτλας", translit: "Átlās", tradition: "Greek",
  tagline: "Titan condemned to hold up the sky",
  body: `
**Atlas** (Ancient Greek: Ἄτλας) is a Titan who was condemned by [[Zeus]] to hold up the sky at the western edge of the world.[1]
He is the brother of [[Prometheus]] and the father of the Pleiades, including [[Maia]], and of the nymph [[Calypso]]. Although he is often imagined holding the Earth, ancient sources describe him holding up the heavens.
## Infobox
Image: Atlas_Typhoeus_Prometheus.png
Caption: Atlas holding up the sky and Prometheus with the eagle; Laconian cup, c. 560–550 BC, Vatican Museums
Image credit: Unknown painter
Type: Titan
Abode: The far west, near the garden of the Hesperides
Parents: Iapetus and Clymene
## Family tree
Parents: Iapetus (father); Clymene (mother)
Siblings: [[Prometheus]]; [[Epimetheus]]; Menoetius
Spouse: Pleione
Children: [[Maia]] and the other Pleiades; the Hyades; [[Calypso]]
## Legends
### Punishment
After the war between the Titans and the gods, Zeus made Atlas stand at the end of the earth and hold up the sky on his shoulders forever.[1]
### Heracles and the golden apples
For one of his labours, [[Heracles]] needed the golden apples of the Hesperides. He offered to hold up the sky while Atlas fetched them. Atlas wanted to leave Heracles there, but Heracles tricked him into taking back the sky by asking him to hold it for just a moment while he adjusted his cloak.[2]
### Turned to stone
In Ovid's version, Atlas refused hospitality to [[Perseus]], who showed him the head of [[Medusa]] and turned him into the Atlas Mountains of North Africa.[3]
## Stories appeared in
* Hesiod, Theogony
* Homer, Odyssey (Book 1)
* Apollodorus, Library (Book 2)
* Ovid, Metamorphoses (Book 4)
## History
In the 16th century the mapmaker Gerardus Mercator called his book of maps an "atlas", and the name has been used for map books ever since. The Atlantic Ocean and the Atlas Mountains are also named after him. The famous Farnese Atlas statue in Naples shows him holding a globe of the stars.
## Related characters
* [[Prometheus]] and [[Epimetheus]], his brothers
* [[Heracles]], who tricked him
* [[Maia]] and [[Calypso]], his daughters
* [[Perseus]]
## References
1. ${THEOG}
2. ${APOL(2)}
3. ${OVID(4)}
`},
{
  slug: "leto", name: "Leto", devanagari: "Λητώ", translit: "Lētṓ", tradition: "Greek",
  tagline: "Titaness, mother of Apollo and Artemis",
  body: `
**Leto** (Ancient Greek: Λητώ) is a Titaness and the mother of the twins [[Apollo]] and [[Artemis]] by [[Zeus]].[1]
Persecuted by the jealous [[Hera]], she wandered the earth looking for a place to give birth, until the floating island of Delos took her in. She is remembered as a gentle, modest goddess and a devoted mother.
## Infobox
Roman equivalent: Latona
Type: Titan
Consort: Zeus
Parents: Coeus and Phoebe
## Family tree
Parents: Coeus (father); Phoebe (mother)
Spouse: [[Zeus]]
Children: [[Apollo]]; [[Artemis]]
## Legends
### The birth on Delos
[[Hera]] forbade every land under the sun to receive Leto. Only the small rocky island of Delos, which was then floating and not rooted to the sea floor, agreed. There, holding a palm tree, Leto gave birth to [[Artemis]] and [[Apollo]].[1]
### The Lycian peasants
When thirsty Leto tried to drink from a pond in Lycia, local farmers stirred up the mud to stop her. She turned them into frogs.[2]
### Niobe's boast
Queen Niobe mocked Leto for having only two children. Leto's twins avenged her by killing Niobe's children.[2]
## Stories appeared in
* Homeric Hymn to Apollo
* Hesiod, Theogony
* Ovid, Metamorphoses (Book 6)
## History of worship
Leto was worshipped together with her children, especially on Delos and at the Letoon in Lycia, now a World Heritage Site in Turkey.
## Related characters
* [[Apollo]] and [[Artemis]], her twins
* [[Zeus]], their father
* [[Hera]], who persecuted her
## References
1. Homeric Hymn to Apollo.
2. ${OVID(6)}
`},
{
  slug: "metis", name: "Metis", devanagari: "Μῆτις", translit: "Mêtis", tradition: "Greek",
  tagline: "Titaness of wisdom, first wife of Zeus and mother of Athena",
  body: `
**Metis** (Ancient Greek: Μῆτις, "cunning intelligence") is a Titaness of wisdom and clever planning, and the first wife of [[Zeus]].[1]
She was the mother of [[Athena]]. Fearing a prophecy that her son would overthrow him, Zeus swallowed her while she was pregnant, and Athena was later born from his head.
## Infobox
Type: Titan; Oceanid
Consort: Zeus
Parents: Oceanus and Tethys
## Family tree
Parents: Oceanus (father); Tethys (mother)
Spouse: [[Zeus]]
Children: [[Athena]]
## Legends
### Freeing the Olympians
Metis gave [[Cronus]] a drug that made him vomit up the children he had swallowed, helping [[Zeus]] win his war.[2]
### Swallowed by Zeus
[[Gaia]] and [[Uranus]] warned Zeus that Metis would bear a daughter as wise as him, and then a son who would rule gods and men. To prevent this, Zeus swallowed Metis. Her wisdom stayed within him, and her daughter [[Athena]] sprang from his head.[1]
## Stories appeared in
* Hesiod, Theogony
* Apollodorus, Library (Book 1)
## History
In Greek, metis means the kind of cunning cleverness admired in heroes such as [[Odysseus]]. One of Jupiter's moons is named after her.
## Related characters
* [[Zeus]], her husband
* [[Athena]], her daughter
* [[Cronus]], to whom she gave the drug
## References
1. ${THEOG}
2. ${APOL(1)}
`},
{
  slug: "themis", name: "Themis", devanagari: "Θέμις", translit: "Thémis", tradition: "Greek",
  tagline: "Titaness of divine law, order and justice",
  body: `
**Themis** (Ancient Greek: Θέμις, "that which is laid down") is the Titaness of divine law, order and custom.[1]
She was the second wife of [[Zeus]] and the mother of the Seasons (Horae) and, in one account, the Fates ([[Moirai]]). She gave wise counsel to the gods and once held the oracle at Delphi.
## Infobox
Type: Titan
Symbols: Scales (in later art)
Consort: Zeus
Parents: Uranus and Gaia
## Family tree
Parents: [[Uranus]] (father); [[Gaia]] (mother)
Siblings: [[Cronus]]; [[Rhea]]; [[Mnemosyne]] and the other Titans
Spouse: [[Zeus]]
Children: the Horae (Eunomia, Dike and Eirene); the [[Moirai]] (in one passage of Hesiod)
Note: Aeschylus makes her the mother of [[Prometheus]].
## Legends
### Counsellor of Zeus
Themis sat beside [[Zeus]] and advised him. In the Iliad she calls the gods to assembly.[2]
### The oracle at Delphi
According to Aeschylus, the oracle at Delphi passed from [[Gaia]] to Themis, then to Phoebe, and finally to [[Apollo]].[3]
### The prophecy about Thetis
Themis is said to have warned the gods that the sea goddess [[Thetis]] would bear a son greater than his father, which is why Thetis was married to a mortal.[4]
## Stories appeared in
* Hesiod, Theogony
* Homer, Iliad (Books 15 and 20)
* Aeschylus, Eumenides
## History
Themis stood for the right order of things. Modern statues of "Lady Justice" with scales draw partly on her and on the Roman goddess Justitia.
## Related characters
* [[Zeus]], her husband
* [[Moirai]], her daughters in one account
* [[Gaia]], her mother
## References
1. ${THEOG}
2. ${IL(20)}
3. Aeschylus, Eumenides.
4. Pindar, Isthmian Ode 8.
`},
{
  slug: "mnemosyne", name: "Mnemosyne", devanagari: "Μνημοσύνη", translit: "Mnēmosýnē", tradition: "Greek",
  tagline: "Titaness of memory and mother of the Muses",
  body: `
**Mnemosyne** (Ancient Greek: Μνημοσύνη, "memory") is the Titaness of memory. With [[Zeus]], she became the mother of the nine [[Muses]].[1]
Since poetry in early Greece was memorised and recited, memory was seen as the mother of all the arts.
## Infobox
Type: Titan
Consort: Zeus
Parents: Uranus and Gaia
## Family tree
Parents: [[Uranus]] (father); [[Gaia]] (mother)
Siblings: [[Cronus]]; [[Rhea]]; [[Themis]] and the other Titans
Spouse: [[Zeus]]
Children: the nine [[Muses]]
## Legends
### Mother of the Muses
Hesiod says that Zeus lay with Mnemosyne for nine nights in Pieria, and a year later she gave birth to the nine Muses.[1]
### The pool of memory
Gold tablets buried with followers of the Orphic religion tell the dead to avoid the spring of Lethe (forgetfulness) in the underworld and drink instead from the pool of Mnemosyne.[2]
## Stories appeared in
* Hesiod, Theogony
* Orphic gold tablets
## History
The word "mnemonic", a memory aid, comes from her name.
## Related characters
* [[Zeus]], her consort
* [[Muses]], her daughters
## References
1. ${THEOG}
2. ${GANTZ}
`},
{
  slug: "maia", name: "Maia", devanagari: "Μαῖα", translit: "Maîa", tradition: "Greek",
  tagline: "Eldest of the Pleiades and mother of Hermes",
  body: `
**Maia** (Ancient Greek: Μαῖα) is a mountain nymph, the eldest of the seven Pleiades, daughters of the Titan [[Atlas]].[1]
She is the mother of [[Hermes]] by [[Zeus]], born in a cave on Mount Cyllene in Arcadia.
## Infobox
Type: Nymph; Pleiad
Abode: Mount Cyllene, Arcadia
Consort: Zeus
Parents: Atlas and Pleione
## Family tree
Parents: [[Atlas]] (father); Pleione (mother)
Siblings: the other Pleiades; [[Calypso]]
Spouse: [[Zeus]]
Children: [[Hermes]]
## Legends
### Birth of Hermes
Maia lived quietly in a shadowy cave, where Zeus visited her at night while [[Hera]] slept. She gave birth to [[Hermes]], who slipped out of his cradle on his very first day.[1]
### The Pleiades in the sky
Maia and her six sisters became the star cluster known as the Pleiades.[2]
## Stories appeared in
* Homeric Hymn to Hermes
* Hesiod, Theogony
* Apollodorus, Library (Book 3)
## History
The Romans had a separate goddess called Maia, associated with spring, after whom the month of May is said to be named; the two were often merged.
## Related characters
* [[Hermes]], her son
* [[Zeus]], his father
* [[Atlas]], her father
## References
1. Homeric Hymn to Hermes.
2. ${APOL(3)}
`}
];
