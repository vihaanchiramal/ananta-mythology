// Important Greek mythological figures: monsters, kings, enchantresses and the people of the Odyssey.
const THEOG = "Hesiod, Theogony.";
const WD = "Hesiod, Works and Days.";
const IL = b => "Homer, Iliad, Book " + b + ".";
const OD = b => "Homer, Odyssey, Book " + b + ".";
const APOL = b => "Apollodorus, Library (Bibliotheca), Book " + b + ".";
const EPIT = "Apollodorus, Library, Epitome.";
const OVID = b => "Ovid, Metamorphoses, Book " + b + ".";
const GANTZ = "Timothy Gantz, Early Greek Myth: A Guide to Literary and Artistic Sources (Johns Hopkins University Press, 1993).";

export const GREEK_FIGURES = [
{
  slug: "pandora", name: "Pandora", devanagari: "Πανδώρα", translit: "Pandṓra", tradition: "Greek",
  tagline: "The first woman, who opened the jar of evils",
  body: `
**Pandora** (Ancient Greek: Πανδώρα, "all-gifted") is the first woman in Greek mythology, created by the gods on [[Zeus]]'s orders.[1]
She was sent as a punishment after [[Prometheus]] stole fire for humans. She opened a jar that released all the evils into the world, leaving only Hope inside.
## Infobox
Image: Pandora_-_John_William_Waterhouse.jpg
Caption: Pandora; painting by John William Waterhouse, 1896
Image credit: John William Waterhouse
Symbols: Jar (pithos)
Consort: Epimetheus
## Family tree
Spouse: [[Epimetheus]]
Children: Pyrrha
Note: She was shaped from earth and water by [[Hephaestus]] and given gifts by the other gods.
## Legends
### Made by the gods
[[Hephaestus]] shaped her from clay. [[Athena]] taught her weaving and dressed her, [[Aphrodite]] gave her charm, and [[Hermes]] gave her a cunning mind. She was named "all-gifted" because every god gave her something.[1]
### The jar
Pandora was given to [[Epimetheus]], who accepted her despite his brother's warning. She lifted the lid of a great jar, and out flew sickness, toil and every other trouble. Only Hope (Elpis) remained, caught under the rim.[1]
### Jar, not box
In Hesiod the container is a large storage jar (pithos). The idea of "Pandora's box" comes from a mistranslation popularised by the scholar Erasmus in the 16th century.[2]
## Stories appeared in
* Hesiod, Works and Days and Theogony
* Apollodorus, Library (Book 1)
## History
"Opening Pandora's box" now means starting something that causes many unforeseen problems. She has been painted by Rossetti, Waterhouse and many others.
## Related characters
* [[Epimetheus]], her husband
* [[Prometheus]], whose theft led to her creation
* [[Hephaestus]], who made her
* [[Zeus]], who sent her
## References
1. ${WD}
2. ${GANTZ}
`},
{
  slug: "medusa", name: "Medusa", devanagari: "Μέδουσα", translit: "Médousa", tradition: "Greek",
  tagline: "Gorgon whose gaze turned people to stone",
  body: `
**Medusa** (Ancient Greek: Μέδουσα, "guardian") is the most famous of the three Gorgons, monstrous sisters with snakes for hair. Anyone who looked at her face was turned to stone.[1]
Unlike her two sisters, she was mortal. The hero [[Perseus]] cut off her head, and the winged horse [[Pegasus]] sprang from her neck.
## Infobox
Image: Caravaggio_-_Medusa_-_Google_Art_Project.jpg
Caption: Medusa; painted shield by Caravaggio, c. 1597, Uffizi, Florence
Image credit: Caravaggio
Type: Gorgon
Abode: The far west, near the edge of the world
## Family tree
Parents: Phorcys (father); Ceto (mother)
Siblings: Stheno; Euryale (the other Gorgons); the Graeae
Children: [[Pegasus]] and Chrysaor (with [[Poseidon]])
## Legends
### From maiden to monster
In Ovid's version, Medusa was once a beautiful young woman. After [[Poseidon]] assaulted her in a temple of [[Athena]], the goddess changed her hair into snakes.[2]
### Death at the hands of Perseus
[[Perseus]] approached the sleeping Gorgons, looking only at Medusa's reflection in his polished shield, and cut off her head. From her neck sprang [[Pegasus]] and the warrior Chrysaor.[1]
### A weapon and a shield
Perseus used the head to turn his enemies to stone and then gave it to [[Athena]], who placed it on her aegis.[3]
## Stories appeared in
* Hesiod, Theogony
* Pindar, Pythian Ode 12
* Apollodorus, Library (Book 2)
* Ovid, Metamorphoses (Book 4)
## History
Gorgon faces (gorgoneia) were painted on shields and carved on temples to scare away evil. Medusa has become one of the most recognisable images in art, from Caravaggio's painted shield to modern logos.
## Related characters
* [[Perseus]], who beheaded her
* [[Athena]], who wears her head
* [[Poseidon]], father of her children
* [[Pegasus]], her son
## References
1. ${THEOG}
2. ${OVID(4)}
3. ${APOL(2)}
`},
{
  slug: "pegasus", name: "Pegasus", devanagari: "Πήγασος", translit: "Pḗgasos", tradition: "Greek",
  tagline: "Immortal winged horse",
  body: `
**Pegasus** (Ancient Greek: Πήγασος) is an immortal winged horse who sprang from the neck of [[Medusa]] when [[Perseus]] beheaded her.[1]
He was tamed by the hero [[Bellerophon]] and helped him kill the Chimera. Later he carried the thunderbolts of [[Zeus]] and was placed among the stars.
## Infobox
Type: Winged horse
Abode: Olympus
## Family tree
Parents: [[Poseidon]] (father); [[Medusa]] (mother)
Siblings: Chrysaor
## Legends
### Birth
When Perseus cut off Medusa's head, Pegasus and his brother Chrysaor sprang out. Hesiod says he flew up to Olympus and carries the thunder and lightning for Zeus.[1]
### Hippocrene
Where Pegasus struck the ground with his hoof on Mount Helicon, a spring burst out. It was called Hippocrene, "horse spring", and was sacred to the [[Muses]].[2]
### With Bellerophon
[[Bellerophon]] caught Pegasus with a golden bridle from [[Athena]] and rode him against the Chimera. When Bellerophon tried to fly to Olympus, Pegasus threw him off.[3]
## Stories appeared in
* Hesiod, Theogony
* Pindar, Olympian Ode 13
* Ovid, Metamorphoses (Book 5)
## History
Pegasus is a constellation of the northern sky and a popular symbol of inspiration and of flight, used today in many logos.
## Related characters
* [[Bellerophon]], his rider
* [[Medusa]] and [[Poseidon]], his parents
* [[Perseus]]
## References
1. ${THEOG}
2. ${OVID(5)}
3. Pindar, Olympian Ode 13.
`},
{
  slug: "minotaur", name: "Minotaur", devanagari: "Μινώταυρος", translit: "Minṓtauros", tradition: "Greek",
  tagline: "Bull-headed monster of the Cretan Labyrinth",
  body: `
The **Minotaur** (Ancient Greek: Μινώταυρος, "bull of Minos") is a monster with the head of a bull and the body of a man. He lived in the Labyrinth on Crete and was killed by [[Theseus]].[1]
His own name was Asterion.
## Infobox
Type: Monster (half bull, half man)
Abode: The Labyrinth, Crete
## Family tree
Parents: Pasiphae (mother); the Cretan Bull (father)
Note: He was the stepson of King [[Minos]] and the half-brother of [[Ariadne]].
## Legends
### The bull from the sea
[[Poseidon]] sent King [[Minos]] a magnificent white bull to be sacrificed. Minos kept it instead. As punishment, Poseidon made Queen Pasiphae fall in love with the bull, and she gave birth to the Minotaur.[1]
### The Labyrinth
[[Minos]] ordered [[Daedalus]] to build a vast maze, the Labyrinth, to imprison the monster.[1]
### Tribute from Athens
Athens was forced to send seven young men and seven young women to Crete to be fed to the Minotaur. [[Theseus]] volunteered, and with [[Ariadne]]'s thread he killed the monster and found his way out.[2]
## Stories appeared in
* Apollodorus, Library (Book 3 and Epitome)
* Plutarch, Life of Theseus
* Ovid, Metamorphoses (Book 8)
## History
The myth may echo the Bronze Age palace of Knossos, with its maze of rooms and its frescoes of young people leaping over bulls. The Minotaur has remained a popular figure in art, from Greek vases to Picasso.
## Similar figures
Demon who takes the form of a bull or buffalo: [[hindu/Mahishasura]]
## Related characters
* [[Theseus]], who killed him
* [[Minos]], his stepfather
* [[Ariadne]], his half-sister
* [[Daedalus]], who built his prison
## References
1. ${APOL(3)}
2. Plutarch, Life of Theseus.
`},
{
  slug: "minos", name: "Minos", devanagari: "Μίνως", translit: "Mínōs", tradition: "Greek",
  tagline: "King of Crete and judge of the dead",
  body: `
**Minos** (Ancient Greek: Μίνως) is a legendary king of Crete, the son of [[Zeus]] and [[Europa]]. He ruled a powerful sea empire from Knossos.[1]
After his death he became one of the judges of the dead in the underworld. The Bronze Age "Minoan" civilisation of Crete was named after him by modern archaeologists.
## Infobox
Affiliation: King of Crete
Abode: Knossos
Consort: Pasiphae
Parents: Zeus and Europa
## Family tree
Parents: [[Zeus]] (father); [[Europa]] (mother)
Siblings: Rhadamanthus; Sarpedon
Spouse: Pasiphae (a daughter of [[Helios]])
Children: [[Ariadne]]; Phaedra; Androgeus; Deucalion; Glaucus
Note: His wife Pasiphae was the mother of the [[Minotaur]].
## Legends
### Poseidon's bull
Minos prayed to [[Poseidon]] for a sign that he should be king. A white bull rose from the sea. Minos kept it instead of sacrificing it, which led to the birth of the [[Minotaur]].[1]
### The tribute
When his son Androgeus was killed in Attica, Minos made war on Athens and forced the city to send young people as food for the Minotaur.[2]
### Hunting Daedalus
Minos pursued [[Daedalus]] to Sicily by setting a puzzle: threading a spiral shell. Only Daedalus could solve it, which gave him away. But the Sicilian king's daughters killed Minos in his bath.[2]
### Judge of the dead
In the Odyssey, [[Odysseus]] sees Minos in the underworld, holding a golden sceptre and judging the dead.[3]
## Stories appeared in
* Homer, Iliad and Odyssey (Book 11)
* Apollodorus, Library (Book 3 and Epitome)
* Plato, Gorgias (as a judge of the dead)
## History
Excavating at Knossos in the early 1900s, Sir Arthur Evans named the civilisation he uncovered "Minoan" after this king.
## Similar figures
Judge of the dead: [[hindu/Yama]]
## Related characters
* [[Europa]] and [[Zeus]], his parents
* [[Ariadne]], his daughter
* [[Daedalus]], his craftsman
* [[Minotaur]], his stepson
## References
1. ${APOL(3)}
2. ${EPIT}
3. ${OD(11)}
`},
{
  slug: "ariadne", name: "Ariadne", devanagari: "Ἀριάδνη", translit: "Ariádnē", tradition: "Greek",
  tagline: "Cretan princess who helped Theseus and married Dionysus",
  body: `
**Ariadne** (Ancient Greek: Ἀριάδνη) is a princess of Crete, the daughter of King [[Minos]]. She gave [[Theseus]] the thread that led him out of the Labyrinth after he killed the [[Minotaur]].[1]
Theseus took her with him but left her on the island of Naxos, where the god [[Dionysus]] found her and made her his wife.
## Infobox
Affiliation: Princess of Crete
Symbols: Thread, crown
Consort: Dionysus
Parents: Minos and Pasiphae
## Family tree
Parents: [[Minos]] (father); Pasiphae (mother)
Siblings: Phaedra; Androgeus; [[Minotaur]] (half-brother)
Spouse: [[Dionysus]]
Children: Oenopion; Staphylus; Thoas
## Legends
### The thread
Ariadne fell in love with [[Theseus]] and gave him a ball of thread, on the advice of [[Daedalus]]. He tied it at the entrance of the Labyrinth and followed it back after killing the Minotaur.[1]
### Abandoned on Naxos
Theseus sailed away with Ariadne but left her asleep on Naxos. Ancient writers disagreed on why.[2]
### Bride of Dionysus
[[Dionysus]] found Ariadne on Naxos and married her. He placed her wedding crown in the sky as the constellation Corona Borealis.[3]
## Stories appeared in
* Homer, Odyssey (Book 11)
* Catullus, Poem 64
* Ovid, Metamorphoses (Book 8) and Heroides
* Plutarch, Life of Theseus
## History
The phrase "Ariadne's thread" is used for a method of solving a complicated problem. She inspired operas by Monteverdi and Richard Strauss.
## Related characters
* [[Theseus]], whom she saved
* [[Dionysus]], her husband
* [[Minos]], her father
* [[Minotaur]], her half-brother
## References
1. Plutarch, Life of Theseus.
2. Catullus, Poem 64.
3. ${OVID(8)}
`},
{
  slug: "medea", name: "Medea", devanagari: "Μήδεια", translit: "Mḗdeia", tradition: "Greek",
  tagline: "Sorceress of Colchis who helped Jason win the Golden Fleece",
  body: `
**Medea** (Ancient Greek: Μήδεια) is a princess of Colchis and a powerful sorceress, a priestess of [[Hecate]] and a granddaughter of the sun god [[Helios]].[1]
She fell in love with [[Jason]] and used her magic to help him win the Golden Fleece. When he later abandoned her, she took terrible revenge, as told in Euripides's tragedy Medea.
## Infobox
Image: De_Morgan_Medea.jpg
Caption: Medea; painting by Evelyn De Morgan
Image credit: Evelyn De Morgan
Affiliation: Princess of Colchis
Consort: Jason; later Aegeus
Parents: Aeetes and Idyia
## Family tree
Parents: Aeetes, king of Colchis (father); Idyia (mother)
Siblings: Chalciope; Apsyrtus
Spouse: [[Jason]]; [[Aegeus]]
Children: Mermerus and Pheres (with [[Jason]]); Medus (with [[Aegeus]])
Note: Her father was a son of [[Helios]], and her aunt was the enchantress [[Circe]].
## Legends
### Helping Jason
Medea gave [[Jason]] a magic ointment to protect him from the fire-breathing bulls and lulled the dragon that guarded the Golden Fleece to sleep.[1]
### Flight from Colchis
To slow down her father's pursuit, Medea's brother Apsyrtus was killed. Ancient writers disagree about how and by whom.[2]
### Pelias
Back in Iolcus, Medea showed the daughters of King Pelias how she could make an old ram young again by cutting it up and boiling it with herbs. They tried the same on their father, who died.[2]
### Revenge in Corinth
When Jason left her to marry the princess of Corinth, Medea sent the bride a poisoned robe. In Euripides's play she also kills her own children and escapes in a chariot sent by Helios.[3]
### Athens
Medea fled to Athens and married King [[Aegeus]]. She tried to poison the young [[Theseus]], but was discovered and driven out.[2]
## Stories appeared in
* Apollonius of Rhodes, Argonautica
* Euripides, Medea
* Ovid, Metamorphoses (Book 7)
* Seneca, Medea
## History
Euripides's Medea (431 BC) remains one of the most performed Greek tragedies, raising questions about the treatment of women and foreigners.
## Related characters
* [[Jason]], her husband
* [[Circe]], her aunt
* [[Hecate]], her goddess
* [[Aegeus]] and [[Theseus]]
## References
1. Apollonius of Rhodes, Argonautica.
2. ${APOL(1)}
3. Euripides, Medea.
`},
{
  slug: "circe", name: "Circe", devanagari: "Κίρκη", translit: "Kírkē", tradition: "Greek",
  tagline: "Enchantress who turned Odysseus's men into pigs",
  body: `
**Circe** (Ancient Greek: Κίρκη) is an enchantress, a daughter of the sun god [[Helios]], who lives on the island of Aeaea.[1]
With potions and her wand, she turns visitors into animals. In the Odyssey she transforms [[Odysseus]]'s crew into pigs, but Odysseus resists her with the help of [[Hermes]], and she becomes his host and helper.
## Infobox
Image: Circe_Offering_the_Cup_to_Odysseus.jpg
Caption: Circe Offering the Cup to Ulysses; painting by John William Waterhouse, 1891, Gallery Oldham
Image credit: John William Waterhouse
Type: Goddess and enchantress
Abode: The island of Aeaea
Symbols: Wand, cup of potion, wild animals
Parents: Helios and Perse
## Family tree
Parents: [[Helios]] (father); Perse (mother)
Siblings: Aeetes; Pasiphae
Children: Telegonus (with [[Odysseus]], in a later epic)
Note: She was the aunt of [[Medea]].
## Legends
### Men into pigs
Odysseus's men found Circe's palace, surrounded by tame wolves and lions. She gave them food mixed with a drug and turned them into pigs.[1]
### Moly
[[Hermes]] gave Odysseus a magic herb called moly, which protected him from her potion. Circe, unable to enchant him, freed his men and welcomed them for a year.[1]
### Directions to the underworld
Before Odysseus left, Circe told him to visit the underworld to consult the prophet Tiresias, and warned him about the Sirens and Scylla.[2]
### Scylla and Glaucus
In Ovid's version, the sea god Glaucus asked Circe for a love potion for the nymph Scylla. Jealous, Circe poisoned Scylla's bathing pool and turned her into a monster.[3]
## Stories appeared in
* Homer, Odyssey (Books 10–12)
* Hesiod, Theogony
* Apollonius of Rhodes, Argonautica (Book 4)
* Ovid, Metamorphoses (Book 14)
## History
Circe has been a favourite subject of painters and writers; Madeline Miller's novel Circe (2018) retells the myth from her point of view.
## Related characters
* [[Odysseus]], her guest
* [[Helios]], her father
* [[Hermes]], who protected Odysseus
* [[Medea]], her niece
## References
1. ${OD(10)}
2. ${OD(12)}
3. ${OVID(14)}
`},
{
  slug: "calypso", name: "Calypso", devanagari: "Καλυψώ", translit: "Kalypsṓ", tradition: "Greek",
  tagline: "Nymph who kept Odysseus on her island for seven years",
  body: `
**Calypso** (Ancient Greek: Καλυψώ, "she who conceals") is a nymph who lives on the island of Ogygia. She kept [[Odysseus]] with her for seven years and offered to make him immortal if he would stay.[1]
Odysseus longed for home, and the gods finally ordered her to let him go.
## Infobox
Type: Nymph
Abode: The island of Ogygia
Parents: Atlas
## Family tree
Parents: [[Atlas]] (father)
Note: Homer calls her the daughter of [[Atlas]], which makes her a sister of [[Maia]] and the other Pleiades.
## Legends
### Odysseus on Ogygia
Shipwrecked, [[Odysseus]] washed up on Calypso's island. She loved him and kept him there, but each day he sat on the shore weeping for home.[1]
### Hermes brings the message
At [[Athena]]'s request, [[Zeus]] sent [[Hermes]] to order Calypso to release him. She complained that the gods were jealous when goddesses loved mortals, but obeyed, and helped Odysseus build a raft.[2]
## Stories appeared in
* Homer, Odyssey (Books 1, 5 and 7)
* Hesiod, Theogony
## History
Calypso has inspired many later works, including the French novel [[Telemachus]] by Fénelon (1699). A moon of Saturn is named after her.
## Related characters
* [[Odysseus]], whom she loved
* [[Atlas]], her father
* [[Hermes]], who brought Zeus's command
## References
1. ${OD(1)}
2. ${OD(5)}
`},
{
  slug: "penelope", name: "Penelope", devanagari: "Πηνελόπη", translit: "Pēnelópē", tradition: "Greek",
  tagline: "Faithful wife of Odysseus who outwitted her suitors",
  body: `
**Penelope** (Ancient Greek: Πηνελόπη) is the wife of [[Odysseus]], king of Ithaca. For twenty years she waited for him to return from the Trojan War, keeping more than a hundred suitors at bay with her cleverness.[1]
She is the great example of faithfulness in Greek literature, and as clever as her husband.
## Infobox
Affiliation: Queen of Ithaca
Consort: Odysseus
Parents: Icarius and Periboea
## Family tree
Parents: Icarius (father); Periboea (mother)
Spouse: [[Odysseus]]
Children: [[Telemachus]]
Note: Her father Icarius was a brother of Tyndareus, so she was a cousin of [[Helen]] and [[Clytemnestra]].
## Legends
### The shroud
Penelope told the suitors she would choose a husband when she finished weaving a burial shroud for Odysseus's father, Laertes. Each night she secretly unpicked what she had woven during the day. The trick worked for three years until a maid betrayed her.[1]
### The contest of the bow
Penelope promised to marry whoever could string Odysseus's great bow and shoot an arrow through twelve axe-heads. None of the suitors could, except a beggar, who was Odysseus in disguise.[2]
### The secret of the bed
Even after Odysseus revealed himself, Penelope tested him by asking for their bed to be moved. Odysseus angrily replied that it could not be moved, because he had built it around the trunk of a living olive tree. Only then did she embrace him.[3]
## Stories appeared in
* Homer, Odyssey
* Ovid, Heroides (Letter 1)
## History
Penelope has been admired since antiquity for her loyalty and intelligence. Margaret Atwood's The Penelopiad (2005) retells the Odyssey from her point of view.
## Similar figures
Faithful wife who sets a test to recognise her returning husband: [[hindu/Damayanti]]
## Related characters
* [[Odysseus]], her husband
* [[Telemachus]], her son
* [[Helen]], her cousin
## References
1. ${OD(2)}
2. ${OD(21)}
3. ${OD(23)}
`},
{
  slug: "telemachus", name: "Telemachus", devanagari: "Τηλέμαχος", translit: "Tēlémakhos", tradition: "Greek",
  tagline: "Son of Odysseus and Penelope",
  body: `
**Telemachus** (Ancient Greek: Τηλέμαχος) is the son of [[Odysseus]] and [[Penelope]]. He was a baby when his father left for Troy and grew up without him.[1]
The first four books of the Odyssey follow his journey to find news of his father, guided by the goddess [[Athena]].
## Infobox
Affiliation: Prince of Ithaca
Parents: Odysseus and Penelope
## Family tree
Parents: [[Odysseus]] (father); [[Penelope]] (mother)
Note: His grandfather was Laertes.
## Legends
### The journey
[[Athena]], disguised as an old family friend named Mentor, encouraged Telemachus to stand up to the suitors and to sail to Pylos and Sparta. There, [[Nestor]] and [[Menelaus]] told him what they knew of his father.[1]
### Reunion
Returning to Ithaca, Telemachus met his father, disguised as a beggar, in the hut of the swineherd Eumaeus. Together they planned the downfall of the suitors.[2]
### The fight in the hall
Telemachus hid the suitors' weapons and fought beside his father in the battle in the great hall.[3]
## Stories appeared in
* Homer, Odyssey (Books 1–4, 15–24)
* Fénelon, Telemachus (1699)
## History
The word "mentor", meaning a wise guide, comes from the name of the friend whose shape Athena took to guide Telemachus.
## Related characters
* [[Odysseus]] and [[Penelope]], his parents
* [[Athena]], his guide
* [[Nestor]] and [[Menelaus]], whom he visited
## References
1. ${OD("1–4")}
2. ${OD(16)}
3. ${OD(22)}
`},
{
  slug: "polyphemus", name: "Polyphemus", devanagari: "Πολύφημος", translit: "Polýphēmos", tradition: "Greek",
  tagline: "One-eyed Cyclops blinded by Odysseus",
  body: `
**Polyphemus** (Ancient Greek: Πολύφημος) is a giant one-eyed Cyclops, a son of [[Poseidon]]. In the Odyssey he traps [[Odysseus]] and his men in his cave and eats several of them, until Odysseus blinds him and escapes.[1]
## Infobox
Type: Cyclops
Abode: A cave on the island of the Cyclopes
Parents: Poseidon and Thoosa
## Family tree
Parents: [[Poseidon]] (father); Thoosa (mother)
## Legends
### "Nobody"
Trapped in the cave, [[Odysseus]] gave Polyphemus strong wine and told him his name was "Nobody". When the giant fell asleep, Odysseus and his men drove a sharpened stake into his eye. Polyphemus shouted that "Nobody" was hurting him, so the other Cyclopes did not come.[1]
### Escape under the sheep
In the morning, the blind giant felt the backs of his sheep as they left the cave. Odysseus and his men escaped by clinging to their bellies.[1]
### The curse
As he sailed away, Odysseus proudly shouted his real name. Polyphemus prayed to his father [[Poseidon]], who then delayed Odysseus's homecoming for years.[1]
### Galatea
Later poets tell of the lovesick Polyphemus singing to the sea nymph Galatea. In Ovid, he crushes her lover Acis with a rock.[2]
## Stories appeared in
* Homer, Odyssey (Book 9)
* Euripides, Cyclops
* Theocritus, Idyll 11
* Ovid, Metamorphoses (Book 13)
## History
The story of tricking a giant with a false name appears in folk tales across the world. Polyphemus is a popular subject in art, from Greek vases to Annibale Carracci's frescoes.
## Related characters
* [[Odysseus]], who blinded him
* [[Poseidon]], his father
## References
1. ${OD(9)}
2. ${OVID(13)}
`},
{
  slug: "typhon", name: "Typhon", devanagari: "Τυφῶν", translit: "Typhôn", tradition: "Greek",
  tagline: "Monstrous storm giant who challenged Zeus",
  body: `
**Typhon** (Ancient Greek: Τυφῶν) is the most fearsome monster in Greek mythology. He had a hundred serpent heads that flashed fire and made every kind of noise.[1]
The youngest son of [[Gaia]], he challenged [[Zeus]] for rule of the universe and was defeated after a terrible battle. He is the father of many monsters, including [[Cerberus]].
## Infobox
Type: Giant; monster
Abode: Beneath Mount Etna (or in Tartarus)
## Family tree
Parents: [[Gaia]] (mother); Tartarus (father)
Spouse: Echidna
Children: [[Cerberus]]; the Lernaean Hydra; the Chimera; Orthrus
## Legends
### Battle with Zeus
After the defeat of the Titans, [[Gaia]] bore Typhon to take revenge. The earth, sea and sky shook as Zeus fought him. Zeus finally struck all his heads with thunderbolts and threw him into Tartarus.[1]
### Cutting Zeus's sinews
In Apollodorus's version, Typhon at first overpowered Zeus and cut out the sinews of his hands and feet. [[Hermes]] stole them back, and Zeus recovered to defeat him.[2]
### Under Etna
Pindar and Aeschylus say that Typhon lies buried beneath Mount Etna in Sicily, and the volcano's eruptions are his fiery breath.[3]
## Stories appeared in
* Hesiod, Theogony
* Pindar, Pythian Ode 1
* Aeschylus (attributed), Prometheus Bound
* Apollodorus, Library (Book 1)
## History
Typhon was later identified with the Egyptian god Set. His name may have influenced the word "typhoon".
## Similar figures
Monster defeated by the storm god's thunderbolt: [[hindu/Vritra]], slain by [[hindu/Indra]]
## Related characters
* [[Zeus]], who defeated him
* [[Gaia]], his mother
* [[Cerberus]], his son
## References
1. ${THEOG}
2. ${APOL(1)}
3. Pindar, Pythian Ode 1.
`},
{
  slug: "cerberus", name: "Cerberus", devanagari: "Κέρβερος", translit: "Kérberos", tradition: "Greek",
  tagline: "Multi-headed hound who guards the gates of the underworld",
  body: `
**Cerberus** (Ancient Greek: Κέρβερος) is the monstrous dog who guards the gates of the underworld. He lets the dead enter but never allows them to leave.[1]
He is usually described with three heads, though Hesiod gives him fifty. He serves [[Hades]], and he was captured by [[Heracles]] as his final labour.
## Infobox
Type: Monster; hound of Hades
Abode: The gates of the underworld
## Family tree
Parents: [[Typhon]] (father); Echidna (mother)
Siblings: the Lernaean Hydra; the Chimera; Orthrus
## Legends
### The twelfth labour
For his last labour, [[Heracles]] went down to the underworld to fetch Cerberus. [[Hades]] allowed it if he could overcome the dog without weapons. Heracles wrestled Cerberus into submission, carried him up to King Eurystheus, and then returned him.[2]
### Charmed by music
[[Orpheus]] lulled Cerberus to sleep with his lyre when he went to rescue [[Eurydice]].[3]
### A honey cake
In Virgil's Aeneid, the Sibyl who guides [[Aeneas]] throws Cerberus a drugged honey cake to put him to sleep.[4]
## Stories appeared in
* Hesiod, Theogony
* Homer, Iliad (Book 8) and Odyssey (Book 11), as "the hound of Hades"
* Apollodorus, Library (Book 2)
* Virgil, Aeneid (Book 6)
## History
"A sop to Cerberus" is an old English expression for a bribe to keep someone quiet, from the honey cake in the Aeneid.
## Similar figures
Dogs who guard the realm of the god of death (Yama's two four-eyed dogs in the Rigveda): [[hindu/Yama]]
## Related characters
* [[Hades]], his master
* [[Heracles]], who captured him
* [[Typhon]], his father
* [[Orpheus]], who charmed him
## References
1. ${THEOG}
2. ${APOL(2)}
3. Virgil, Georgics, Book 4.
4. Virgil, Aeneid, Book 6.
`},
{
  slug: "chiron", name: "Chiron", devanagari: "Χείρων", translit: "Kheírōn", tradition: "Greek",
  tagline: "Wise centaur and teacher of heroes",
  body: `
**Chiron** (Ancient Greek: Χείρων) is the wisest and kindest of the centaurs, creatures who are half man and half horse.[1]
Unlike the wild centaurs, he was learned in medicine, music, hunting and prophecy. He taught many great heroes, including [[Achilles]], [[Jason]] and [[Asclepius]].
## Infobox
Type: Centaur
Abode: A cave on Mount Pelion, Thessaly
Parents: Cronus and Philyra
## Family tree
Parents: [[Cronus]] (father); Philyra (mother)
Spouse: Chariclo
Note: In some accounts his daughter Endeis was the mother of [[Peleus]], making Chiron the great-grandfather of [[Achilles]].
## Legends
### A different centaur
Because his father was the Titan [[Cronus]], Chiron was immortal and very different from the other, rowdy centaurs.[1]
### Teacher of heroes
In his cave on Mount Pelion, Chiron raised and taught [[Achilles]], [[Jason]], [[Asclepius]] and others. He also advised [[Peleus]] on how to win [[Thetis]].[2]
### Death
Chiron was accidentally struck by one of [[Heracles]]'s arrows poisoned with the Hydra's blood. In endless pain but unable to die, he gave up his immortality and was placed among the stars.[2]
## Stories appeared in
* Homer, Iliad (Books 4 and 11)
* Pindar, Pythian Odes 3, 4 and 9
* Apollodorus, Library (Book 2)
* Ovid, Fasti
## History
Chiron is identified with the constellation Centaurus. He has been a model of the wise teacher since ancient times.
## Similar figures
Teacher of many great warriors: [[hindu/Drona]], [[hindu/Parashurama]]
## Related characters
* [[Achilles]], [[Jason]] and [[Asclepius]], his students
* [[Cronus]], his father
* [[Heracles]], who accidentally wounded him
* [[Peleus]], his friend
## References
1. ${THEOG}
2. ${APOL(2)}
3. Pindar, Pythian Ode 3.
`},
{
  slug: "sisyphus", name: "Sisyphus", devanagari: "Σίσυφος", translit: "Sísyphos", tradition: "Greek",
  tagline: "Cunning king condemned to roll a boulder uphill forever",
  body: `
**Sisyphus** (Ancient Greek: Σίσυφος) is a legendary king of Corinth (Ephyra), famous as the craftiest of mortals.[1]
He tricked even Death itself. As punishment, he was condemned in the underworld to push a huge boulder up a hill, only for it to roll back down every time it neared the top.
## Infobox
Affiliation: King of Ephyra (Corinth)
Consort: Merope
## Family tree
Parents: Aeolus, son of Hellen (father); Enarete (mother)
Spouse: Merope (one of the Pleiades)
Children: Glaucus; Ornytion
Note: Through Glaucus he was the grandfather of [[Bellerophon]]. This Aeolus is a different figure from [[Aeolus]], keeper of the winds.
## Legends
### Telling Zeus's secret
Sisyphus saw [[Zeus]] carrying off the nymph Aegina and told her father, the river god Asopus, in exchange for a spring for his city.[2]
### Chaining Death
When [[Thanatos]] came to take him, Sisyphus chained him up, so no one on earth could die until [[Ares]] freed him.[3]
### Escaping the underworld
Before he died, Sisyphus told his wife not to bury him properly. In the underworld he complained to [[Persephone]] and was allowed to go back to punish his wife. Once home, he refused to return.[3]
### The boulder
When he finally died, Sisyphus was given his eternal punishment: rolling a boulder uphill that always rolls back down.[1]
## Stories appeared in
* Homer, Odyssey (Book 11)
* Pherecydes and later mythographers
* Ovid, Metamorphoses (Book 4)
## History
"Sisyphean" describes an endless, pointless task. The French writer Albert Camus used him as a symbol of the human condition in The Myth of Sisyphus (1942).
## Related characters
* [[Thanatos]], whom he chained
* [[Bellerophon]], his grandson
* [[Tantalus]], another famous sinner in the underworld
## References
1. ${OD(11)}
2. ${APOL(1)}
3. ${GANTZ}
`},
{
  slug: "tantalus", name: "Tantalus", devanagari: "Τάνταλος", translit: "Tántalos", tradition: "Greek",
  tagline: "King punished with eternal hunger and thirst",
  body: `
**Tantalus** (Ancient Greek: Τάνταλος) is a king of Sipylus in Asia Minor and a son of [[Zeus]]. He was a friend of the gods and dined at their table, but he betrayed their trust.[1]
In the underworld he stands in a pool of water beneath fruit trees, but the water drains away when he bends to drink, and the fruit is blown away when he reaches for it.
## Infobox
Affiliation: King of Sipylus (Lydia)
## Family tree
Divine father: [[Zeus]]
Parents: Plouto, a nymph (mother)
Children: [[Pelops]]; Niobe; Broteas
Note: He was the ancestor of the house of Atreus, including [[Agamemnon]] and [[Menelaus]].
## Legends
### His crimes
Ancient writers give different crimes: Tantalus served his son [[Pelops]] to the gods as a meal to test them, stole the gods' nectar and ambrosia, or revealed their secrets to mortals.[2]
### Eternal punishment
In the Odyssey, [[Odysseus]] sees Tantalus in the underworld, standing in water up to his chin, desperately thirsty, with fruit hanging just out of reach.[1]
### The stone
Pindar describes a different punishment: a huge rock hanging above his head, always threatening to fall.[2]
## Stories appeared in
* Homer, Odyssey (Book 11)
* Pindar, Olympian Ode 1
* Euripides, Orestes
* Ovid, Metamorphoses (Book 6)
## History
The English word "tantalise", meaning to tease with something out of reach, comes from his name, as does the metal tantalum.
## Related characters
* [[Pelops]], his son
* [[Zeus]], his father
* [[Sisyphus]], another sinner in the underworld
* [[Agamemnon]], his descendant
## References
1. ${OD(11)}
2. Pindar, Olympian Ode 1.
`},
{
  slug: "midas", name: "Midas", devanagari: "Μίδας", translit: "Mídās", tradition: "Greek",
  tagline: "King whose touch turned everything to gold",
  body: `
**Midas** (Ancient Greek: Μίδας) is a legendary king of Phrygia in Asia Minor, famous for the "golden touch".[1]
Granted his wish that everything he touched would turn to gold, he soon found that he could not eat or drink. He also received donkey's ears from [[Apollo]] for preferring [[Pan]]'s music.
## Infobox
Affiliation: King of Phrygia
Parents: Gordias
## Family tree
Parents: Gordias (father)
## Legends
### The golden touch
Midas looked after Silenus, the old companion of [[Dionysus]], who had wandered off drunk. As a reward, Dionysus offered him any wish. Midas asked that everything he touched turn to gold. Soon his food and drink turned to gold too.[1]
### Washing it away
Dionysus told Midas to bathe in the river Pactolus. The golden touch washed into the river, which was said to carry gold dust ever after.[1]
### Donkey's ears
Midas judged a music contest between [[Pan]] and [[Apollo]] and preferred Pan. Apollo gave him the ears of a donkey. Midas hid them under a turban, but his barber, unable to keep the secret, whispered it into a hole in the ground. Reeds grew there and whispered it to everyone.[2]
## Stories appeared in
* Herodotus, Histories (Book 1)
* Ovid, Metamorphoses (Book 11)
* Aristotle, Politics (the golden touch)
## History
There was a real King Mita of Phrygia in the 8th century BC, mentioned in Assyrian records. Herodotus says a Midas dedicated a throne at Delphi. The "Midas touch" now means a talent for making money.
## Related characters
* [[Dionysus]], who granted his wish
* [[Apollo]], who gave him donkey's ears
* [[Pan]], whom he judged the winner
## References
1. ${OVID(11)}
2. ${OVID(11)}
3. Herodotus, Histories, Book 1.
`}
];
