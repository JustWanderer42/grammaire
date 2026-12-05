// The 500 most common French words (roughly in frequency order, based on general corpus frequency lists).
// Line format: French | English. Alternatives are separated by commas; text in (brackets) is a hint, not part of the answer.
const RAW = `
le, la, les|the
de|of, from
un, une|a, an
être|to be
et|and
à|to, at, in
il|he, it
avoir|to have
ne… pas|not
je|I
son, sa, ses|his, her, its
que|that, what, than
se|oneself, himself, herself, themselves
qui|who, which
ce|this, that, it
dans|in, inside
en|in, of it, some
du|some, of the
elle|she, it
au|to the, at the
pour|for, in order to
vous|you (formal or plural)
par|by, through
sur|on
faire|to do, to make
plus|more
dire|to say, to tell
me|me, myself
on|one, we, people
mon, ma, mes|my
lui|him, to him, to her
nous|we, us
comme|like, as
mais|but
pouvoir|can, to be able to
avec|with
tout|all, everything
y|there
aller|to go
voir|to see
bien|well, good
où|where
sans|without
tu|you (informal)
ou|or
leur|their, to them
l'homme (m.)|man
si|if, so
deux|two
savoir|to know
vouloir|to want
te|you, yourself (object)
venir|to come
quand|when
grand|big, tall, great
celui|the one
notre|our
devoir|must, to have to
là|there
le jour|day
prendre|to take
même|same, even
votre|your (formal)
rien|nothing
petit|small, little
encore|again, still, yet
aussi|also, too
quelque|some
dont|of which, whose
le temps|time, weather
ça|that, it
peu|little, not much
falloir|to be necessary
sous|under
donner|to give
autre|other
trouver|to find
la chose|thing
l'an (m.)|year
premier|first
croire|to believe
mettre|to put
la vie|life
passer|to pass, to spend (time)
parler|to speak, to talk
la femme|woman, wife
non|no
oui|yes
très|very
moi|me
trois|three
la main|hand
aimer|to love, to like
l'heure (f.)|hour, time (o'clock)
après|after
toujours|always, still
le monde|world, people
entre|between
déjà|already
l'enfant (m./f.)|child
moins|less, minus
alors|so, then
demander|to ask
beaucoup|a lot, much, many
rester|to stay
maintenant|now
avant|before
penser|to think
la maison|house, home
chez|at (someone's place)
depuis|since, for
seul|alone, only
rendre|to give back, to return
le pays|country
la fois|time (occasion)
vers|towards, around
la tête|head
comprendre|to understand
contre|against
nouveau|new
jeune|young
l'œil (m.)|eye
dernier|last
connaître|to know (a person, place)
bon|good
arriver|to arrive, to happen
tenir|to hold
sembler|to seem
cela|that
laisser|to leave, to let
le père|father
la mère|mother
ici|here
la porte|door
regarder|to look at, to watch
vieux|old
parce que|because
la nuit|night
aucun|no, none, not any
chaque|each, every
lequel|which (one)
le mot|word
pendant|during, for
sortir|to go out
pourquoi|why
l'ami (m.)|friend
entendre|to hear
le coup|blow, knock, shot
vivre|to live
chercher|to look for
le cœur|heart
la fin|end
le point|point, dot
cent|hundred
mille|thousand
partir|to leave
suivre|to follow
le travail|work, job
la famille|family
la ville|city, town
beau|beautiful, handsome
écrire|to write
la voix|voice
tomber|to fall
le côté|side
l'eau (f.)|water
attendre|to wait (for)
répondre|to answer
la rue|street
la fille|girl, daughter
le fils|son
le nom|name, noun
commencer|to begin, to start
entrer|to enter, to go in
ouvrir|to open
le corps|body
la guerre|war
l'histoire (f.)|story, history
lire|to read
l'idée (f.)|idea
la mort|death
l'argent (m.)|money, silver
le besoin|need
la question|question
ensemble|together
peut-être|maybe, perhaps
bientôt|soon
vrai|true, real
seulement|only
la chambre|bedroom, room
la table|table
le frère|brother
la sœur|sister
le pied|foot
l'air (m.)|air, look
le moment|moment
les gens|people
enfin|finally, at last
surtout|especially, above all
jamais|never
quatre|four
cinq|five
six|six
sept|seven
huit|eight
neuf|nine, new
dix|ten
vingt|twenty
rire|to laugh
permettre|to allow
tard|late
tôt|early
le matin|morning
le soir|evening
la semaine|week
le mois|month
l'année (f.)|year
aujourd'hui|today
demain|tomorrow
hier|yesterday
manger|to eat
boire|to drink
dormir|to sleep
travailler|to work
jouer|to play
appeler|to call
aider|to help
écouter|to listen (to)
montrer|to show
perdre|to lose
gagner|to win, to earn
acheter|to buy
payer|to pay
apprendre|to learn
oublier|to forget
changer|to change
essayer|to try
finir|to finish
choisir|to choose
recevoir|to receive
envoyer|to send
courir|to run
mourir|to die
naître|to be born
devenir|to become
revenir|to come back
monter|to go up
descendre|to go down
marcher|to walk, to work (function)
mal|badly, pain
mauvais|bad
facile|easy
difficile|difficult
important|important
possible|possible
heureux|happy
triste|sad
fort|strong, loud
long|long
haut|high, tall
bas|low
plein|full
blanc|white
noir|black
rouge|red
bleu|blue
vert|green
français|French
anglais|English
la France|France
l'école (f.)|school
le livre|book
la lettre|letter
la voiture|car
le train|train
la route|road
le chemin|path, way
la place|square, seat, space
la terre|earth, ground, land
le ciel|sky
le soleil|sun
la mer|sea
l'arbre (m.)|tree
la fleur|flower
le chien|dog
le chat|cat
le pain|bread
le vin|wine
le café|coffee, café
le repas|meal
la fenêtre|window
le mur|wall
le lit|bed
le bureau|desk, office
l'ordinateur (m.)|computer
le téléphone|phone
la photo|photo
le film|film, movie
la musique|music
la langue|language, tongue
le problème|problem
la raison|reason
l'exemple (m.)|example
la partie|part, game (match)
le groupe|group
la part|share, part
le cas|case
le fait|fact
le genre|kind, type, gender
la façon|way, manner
la sorte|sort, kind
l'état (m.)|state
la politique|politics, policy
le gouvernement|government
la loi|law
la société|society, company
l'entreprise (f.)|company, business
le prix|price, prize
le nombre|number (quantity)
le numéro|number (phone, house)
l'âge (m.)|age
le doute|doubt
la peur|fear
l'amour (m.)|love
l'envie (f.)|desire, wish
le sens|sense, meaning, direction
l'esprit (m.)|mind, spirit
la force|strength, force
la lumière|light
le feu|fire, traffic light
le bruit|noise
le silence|silence
le regard|look, gaze
le visage|face
la bouche|mouth
le bras|arm
le dos|back
les cheveux|hair
la santé|health
le médecin|doctor
l'hôpital (m.)|hospital
le roi|king
le dieu|god
le parent|parent, relative
le mari|husband
le garçon|boy, waiter
monsieur|sir, Mr, gentleman
madame|madam, Mrs
personne|nobody
la personne|person
quelqu'un|someone
chacun|each one, everyone
plusieurs|several
certain|certain, sure
tel|such
propre|clean, own
simple|simple
pauvre|poor
riche|rich
cher|expensive, dear
libre|free
prêt|ready
sûr|sure, safe
fatigué|tired
malade|ill, sick
content|glad, pleased
gentil|kind, nice
joli|pretty
chaud|hot, warm
froid|cold
prochain|next
ancien|old, former
entier|whole, entire
différent|different
pareil|same, similar
clair|clear, light (colour)
vite|quickly, fast
doucement|gently, slowly
vraiment|really
souvent|often
parfois|sometimes
assez|enough, quite
trop|too, too much
presque|almost
environ|about, around
tellement|so (much)
plutôt|rather
ainsi|thus, like this
donc|so, therefore
pourtant|yet, however
cependant|however
car|because, for
lorsque|when
puisque|since (because)
bien que|although
afin de|in order to
près|near
loin|far
devant|in front of
derrière|behind
autour|around
dehors|outside
partout|everywhere
ailleurs|elsewhere
jusqu'à|until, up to
selon|according to
malgré|despite
parmi|among
sauf|except
comment|how
combien|how much, how many
quel|which, what
quoi|what
arrêter|to stop
continuer|to continue
tourner|to turn
porter|to carry, to wear
apporter|to bring
servir|to serve
sentir|to feel, to smell
se souvenir|to remember
se lever|to get up
s'asseoir|to sit down
jeter|to throw
tirer|to pull, to shoot
pousser|to push, to grow
tuer|to kill
garder|to keep
lever|to raise, to lift
ajouter|to add
expliquer|to explain
raconter|to tell (a story)
décider|to decide
préférer|to prefer
espérer|to hope
imaginer|to imagine
rappeler|to remind, to call back
reconnaître|to recognise
occuper|to occupy
exister|to exist
compter|to count
vendre|to sell
rencontrer|to meet
quitter|to leave (a place, a person)
retrouver|to find again, to meet up
offrir|to offer
présenter|to present, to introduce
obtenir|to obtain, to get
produire|to produce
conduire|to drive, to lead
construire|to build
battre|to beat
pleurer|to cry
chanter|to sing
danser|to dance
voyager|to travel
habiter|to live (reside)
fermer|to close
cacher|to hide
sauver|to save
souffrir|to suffer
craindre|to fear
deviner|to guess
la nouvelle|piece of news, short story
le journal|newspaper
le papier|paper
la classe|class
l'étudiant (m.)|student
le professeur|teacher
le cours|lesson, course
l'examen (m.)|exam
la réponse|answer
la vérité|truth
l'avenir (m.)|future
le passé|past
le souvenir|memory, souvenir
le rêve|dream
le voyage|trip, journey
les vacances|holidays, vacation
le week-end|weekend
le dimanche|Sunday
l'été (m.)|summer
l'hiver (m.)|winter
la gare|station
le magasin|shop
le marché|market
le restaurant|restaurant
l'église (f.)|church
le village|village
la campagne|countryside, campaign
le jardin|garden
le vêtement|garment, piece of clothing
la robe|dress
la couleur|colour, color
la minute|minute
midi|noon, midday
merci|thank you
bonjour|hello, good morning
salut|hi, bye
s'il vous plaît|please
`;

export const WORDS = RAW.trim().split("\n").map((line, rank) => {
  const [fr, en] = line.split("|");
  const art = (fr.match(/^(le|la|les) (?=\S)/) || [])[1] || (/^l'/.test(fr) ? "l'" : "");
  const kind = art ? "noun" : /^to /.test(en) ? "verb" : "other";
  return { id: "w:" + fr, fr, en, rank, art, kind };
});
export const WORD = Object.fromEntries(WORDS.map(w => [w.id, w]));
export const BANDS = [[0, 100], [100, 200], [200, 300], [300, 400], [400, 500]];

// Accepted answers. French → English: any English alternative (ignoring "to", "a/the" and hints in brackets).
// English → French: the word with or without its article (unless articles are required).
const strip = s => s.replace(/\([^)]*\)/g, "").trim();
export function acceptedEn(w) {
  return w.en.split(",").map(strip).filter(Boolean);
}
export function acceptedFr(w, needArticle) {
  const out = [];
  for (const alt of w.fr.split(",").map(strip).filter(Boolean)) {
    out.push(alt);
    if (alt.includes("…")) out.push(alt.replace(/…/g, ""), alt.replace(/…/g, "..."));
    if (w.art && !needArticle) out.push(alt.replace(/^(le |la |les |l')/, ""));
  }
  return out;
}
