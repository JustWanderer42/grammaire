// Sentences test: French ⇄ English translation pairs in six levels.
// Line format: French alternatives ; separated | English alternatives ; separated.
// Text in (brackets) is a hint shown with the prompt, not part of the answer.

export const LEVELS = [
  { id: 1, name: "Everyday basics", sub: "greetings, facts, simple présent", icon: "🌱" },
  { id: 2, name: "Daily life", sub: "routines, plans, near future", icon: "☕" },
  { id: 3, name: "Past & future", sub: "passé composé, imparfait, futur", icon: "🕰️" },
  { id: 4, name: "Opinions & feelings", sub: "what you think and feel", icon: "💬" },
  { id: 5, name: "Travel & situations", sub: "hotels, trains, shops, restaurants", icon: "🧳" },
  { id: 6, name: "Trickier grammar", sub: "subjonctif, si, pronouns, relatives", icon: "🧠" },
];

const RAW = {
1: `
Bonjour, je m'appelle Paul.|Hello, my name is Paul.; Hi, my name is Paul.; Hello, I'm Paul.; Hi, I'm Paul.
Comment tu t'appelles ?; Tu t'appelles comment ?|What's your name? (tu)
J'ai vingt-cinq ans.|I'm twenty-five.; I'm twenty-five years old.
Je suis fatigué.; Je suis fatiguée.|I'm tired.
Il fait froid aujourd'hui.|It's cold today.
Où est la gare ?|Where is the station?; Where is the train station?
Je ne comprends pas.|I don't understand.
Vous parlez anglais ?; Parlez-vous anglais ?; Est-ce que vous parlez anglais ?|Do you speak English? (vous)
Je voudrais un café, s'il vous plaît.|I would like a coffee, please.
C'est combien ?; Combien ça coûte ?; Ça coûte combien ?|How much is it?; How much does it cost?
J'habite à Paris.|I live in Paris.
Nous avons deux enfants.; On a deux enfants.|We have two children.; We have two kids.; We've got two children.
Elle est très gentille.|She is very kind.; She is very nice.
Il est huit heures.|It's eight o'clock.; It's eight.
J'aime beaucoup la musique.|I really like music.; I like music a lot.; I love music.
Je n'aime pas le café.|I don't like coffee.
Quelle heure est-il ?|What time is it?
Mon frère est médecin.|My brother is a doctor.
La maison est grande.|The house is big.; The house is large.
J'ai faim.|I'm hungry.
Tu as soif ?|Are you thirsty? (tu)
Il y a un chat dans le jardin.|There is a cat in the garden.
Je suis français.; Je suis française.|I'm French.
Ma sœur habite à Londres.|My sister lives in London.
Le livre est sur la table.|The book is on the table.
Je travaille dans un bureau.|I work in an office.
Nous allons au cinéma ce soir.; On va au cinéma ce soir.|We're going to the cinema tonight.; We're going to the movies tonight.; We're going to the cinema this evening.
Merci beaucoup !|Thank you very much!; Thanks a lot!
À demain !|See you tomorrow!
Je suis désolé.; Je suis désolée.|I'm sorry.
Il pleut.|It's raining.
J'ai un rendez-vous à trois heures.|I have an appointment at three o'clock.; I have an appointment at three.
Les enfants jouent dans le parc.|The children are playing in the park.; The kids are playing in the park.
Elle boit du thé.|She drinks tea.; She is drinking tea.; She drinks some tea.
Je ne sais pas.|I don't know.
C'est mon ami.; C'est mon amie.|He's my friend.; She's my friend.; This is my friend.
Le magasin ferme à sept heures.|The shop closes at seven.; The store closes at seven.; The shop closes at seven o'clock.; The store closes at seven o'clock.
Tu peux répéter, s'il te plaît ?|Can you repeat that, please? (tu); Could you repeat that, please?; Can you repeat, please?
Je cherche la poste.|I'm looking for the post office.
Il a les yeux bleus.|He has blue eyes.; He's got blue eyes.`,
2: `
Je me lève à sept heures tous les jours.|I get up at seven every day.; I get up at seven o'clock every day.
Je prends le bus pour aller au travail.|I take the bus to work.; I take the bus to go to work.
Qu'est-ce que tu fais ce week-end ?|What are you doing this weekend? (tu)
On mange ensemble ce soir ?|Shall we eat together tonight?; Are we eating together tonight?; Shall we have dinner together tonight?
Elle fait les courses le samedi.|She does the shopping on Saturdays.; She goes shopping on Saturdays.
Je dois partir maintenant.|I have to leave now.; I must leave now.; I have to go now.; I must go now.
Il ne mange jamais de viande.|He never eats meat.
Nous n'avons plus de lait.; On n'a plus de lait.|We have no more milk.; We're out of milk.; We don't have any more milk.; We have no milk left.
Tu veux venir avec nous ?|Do you want to come with us? (tu)
Je peux vous aider ?|Can I help you? (vous); May I help you?
Il faut acheter du pain.|We need to buy bread.; We need to buy some bread.; We have to buy bread.; We have to buy some bread.
Ma mère prépare le dîner.|My mother is making dinner.; My mother is preparing dinner.; My mum is making dinner.; My mom is making dinner.
Je regarde la télé le soir.|I watch TV in the evening.; I watch TV in the evenings.
Ils habitent près de la mer.|They live near the sea.; They live by the sea.
Je vais chez le médecin demain.|I'm going to the doctor tomorrow.; I'm going to the doctor's tomorrow.
Ferme la fenêtre, s'il te plaît.|Close the window, please. (tu); Please close the window.
Je n'ai pas le temps.|I don't have time.; I have no time.; I don't have the time.
Il fait beau, on va se promener ?|The weather's nice, shall we go for a walk?; It's nice out, shall we go for a walk?; It's nice weather, shall we go for a walk?
Elle travaille à la maison depuis un an.|She has been working from home for a year.; She has been working at home for a year.
J'apprends le français depuis deux ans.|I have been learning French for two years.
Le train part dans dix minutes.|The train leaves in ten minutes.
Combien de frères et sœurs as-tu ?; Tu as combien de frères et sœurs ?|How many brothers and sisters do you have? (tu); How many siblings do you have?
Je préfère le thé au café.|I prefer tea to coffee.
Mon téléphone ne marche pas.|My phone doesn't work.; My phone isn't working.
On se voit demain ?|Shall we meet tomorrow?; See you tomorrow?; Are we meeting tomorrow?
Il est en train de dormir.|He is sleeping.; He's asleep.
Je viens de manger.|I have just eaten.; I just ate.
Nous allons partir en vacances.; On va partir en vacances.|We're going to go on holiday.; We're going on holiday.; We're going on vacation.; We're going to go on vacation.
Ça te plaît ?|Do you like it? (tu)
Ce restaurant est trop cher.|This restaurant is too expensive.
J'ai mal à la tête.|I have a headache.; I've got a headache.; My head hurts.
Elle s'habille vite.|She gets dressed quickly.; She dresses quickly.
Tu as besoin d'aide ?|Do you need help? (tu); Do you need any help?
Il y a beaucoup de monde ici.|There are a lot of people here.; There are lots of people here.; It's very crowded here.
Je ne trouve pas mes clés.|I can't find my keys.
On peut payer par carte ?|Can we pay by card?; Can I pay by card?
Je suis en retard.|I'm late.
Attends-moi !|Wait for me! (tu)
Il est plus grand que son frère.|He is taller than his brother.; He is bigger than his brother.
Quel temps fait-il ?|What's the weather like?; How is the weather?`,
3: `
Hier, je suis allé au marché.; Hier, je suis allée au marché.|Yesterday I went to the market.; I went to the market yesterday.
Nous avons mangé au restaurant.; On a mangé au restaurant.|We ate at the restaurant.; We ate at a restaurant.; We ate in a restaurant.
Elle est née en 1990.|She was born in 1990.
Tu as bien dormi ?|Did you sleep well? (tu)
Je n'ai rien compris.|I didn't understand anything.; I understood nothing.
Il a plu toute la journée.|It rained all day.; It rained the whole day.
Quand j'étais petit, j'habitais à la campagne.; Quand j'étais petite, j'habitais à la campagne.|When I was little, I lived in the country.; When I was little, I lived in the countryside.; When I was a child, I lived in the countryside.; When I was small, I lived in the country.
Il faisait beau quand nous sommes arrivés.; Il faisait beau quand on est arrivés.|The weather was nice when we arrived.; It was sunny when we arrived.; It was nice when we arrived.
Je lisais quand le téléphone a sonné.|I was reading when the phone rang.
Ils se sont rencontrés à Paris.|They met in Paris.
Elle s'est levée tard ce matin.|She got up late this morning.
J'ai perdu mon portefeuille.|I lost my wallet.; I have lost my wallet.
Qu'est-ce que tu as fait hier soir ?|What did you do last night? (tu); What did you do yesterday evening?
Nous sommes restés à la maison.; On est restés à la maison.|We stayed at home.; We stayed home.
Je l'ai vu la semaine dernière.|I saw him last week.; I saw it last week.
Demain, il fera chaud.|Tomorrow it will be hot.; It will be hot tomorrow.; Tomorrow it will be warm.
Je t'appellerai ce soir.|I'll call you tonight. (tu); I'll call you this evening.
Nous irons en Italie l'été prochain.; On ira en Italie l'été prochain.|We will go to Italy next summer.
Quand tu arriveras, je serai à la gare.|When you arrive, I'll be at the station. (tu)
Je vais lui écrire une lettre.|I'm going to write him a letter.; I'm going to write her a letter.; I'm going to write a letter to him.; I'm going to write a letter to her.
Il y a deux ans, j'ai déménagé.|Two years ago, I moved.; I moved two years ago.; Two years ago I moved house.
Le film avait déjà commencé.|The film had already started.; The movie had already started.; The film had already begun.; The movie had already begun.
Avant, je fumais, mais j'ai arrêté.|I used to smoke, but I stopped.; I used to smoke, but I quit.
On a attendu le bus pendant une heure.|We waited for the bus for an hour.; We waited for the bus for one hour.
Tu es déjà allé au Japon ?; Tu es déjà allée au Japon ?|Have you ever been to Japan? (tu)
Je ne suis jamais allé en Espagne.; Je ne suis jamais allée en Espagne.|I've never been to Spain.
Elle m'a donné son numéro.|She gave me her number.
Ils ont acheté une nouvelle maison.|They bought a new house.; They have bought a new house.
J'ai oublié de fermer la porte.|I forgot to close the door.; I forgot to shut the door.; I forgot to lock the door.
Nous avons fini le travail à six heures.; On a fini le travail à six heures.|We finished work at six.; We finished the work at six.; We finished work at six o'clock.
Je serai de retour dans une heure.|I'll be back in an hour.; I will be back in an hour.
Ça fait longtemps que je ne l'ai pas vu.|I haven't seen him for a long time.; I haven't seen him in a long time.
Il est parti sans dire au revoir.|He left without saying goodbye.
Les enfants ont joué dans le jardin.|The children played in the garden.; The kids played in the garden.
Quand il était jeune, il jouait au foot.|When he was young, he played football.; When he was young, he used to play football.; When he was young, he played soccer.; When he was young, he used to play soccer.
Je me suis trompé de chemin.; Je me suis trompée de chemin.|I took the wrong way.; I went the wrong way.; I took the wrong road.
Elle a eu de la chance.|She was lucky.; She got lucky.
Nous partirons tôt demain matin.; On partira tôt demain matin.|We'll leave early tomorrow morning.
Qu'est-ce qui s'est passé ?|What happened?
J'ai passé une bonne soirée.|I had a good evening.; I had a nice evening.; I spent a nice evening.`,
4: `
Je pense que tu as raison.|I think you're right. (tu)
Je ne suis pas d'accord.|I don't agree.; I disagree.
À mon avis, c'est une bonne idée.|In my opinion, it's a good idea.; In my opinion, that's a good idea.
Ça m'est égal.|I don't mind.; I don't care.; It's all the same to me.
J'en ai marre.|I'm fed up.; I've had enough.; I'm sick of it.
Elle a peur des chiens.|She's afraid of dogs.; She's scared of dogs.
Je suis content de te voir.; Je suis contente de te voir.|I'm happy to see you. (tu); I'm glad to see you.; I'm pleased to see you.
Ça me fait plaisir.|That makes me happy.; It's my pleasure.; I'm pleased.; That pleases me.
Il s'intéresse à la politique.|He's interested in politics.
Je m'inquiète pour lui.|I'm worried about him.; I worry about him.
Ne t'inquiète pas.|Don't worry. (tu)
Je trouve ce livre ennuyeux.|I find this book boring.; I think this book is boring.
Ce n'est pas grave.|It doesn't matter.; It's not a big deal.; It's not serious.; It's no big deal.
Il vaut mieux partir maintenant.|It's better to leave now.; We'd better leave now.; It's better to go now.
J'ai envie de rester à la maison.|I feel like staying at home.; I feel like staying home.; I want to stay at home.
Tu me manques.|I miss you. (tu)
Ça dépend.|It depends.
Je crois qu'il va pleuvoir.|I think it's going to rain.; I believe it's going to rain.
C'est la meilleure pizza que j'aie jamais mangée.; C'est la meilleure pizza que j'ai jamais mangée.|It's the best pizza I've ever eaten.; It's the best pizza I've ever had.; This is the best pizza I've ever eaten.
Je ne m'attendais pas à ça.|I wasn't expecting that.; I didn't expect that.
Elle est fière de son fils.|She's proud of her son.
Ça ne me dérange pas.|It doesn't bother me.; I don't mind.
J'adore voyager seul.; J'adore voyager seule.|I love travelling alone.; I love traveling alone.; I love travelling on my own.
Il est difficile de trouver un appartement ici.|It's hard to find a flat here.; It's difficult to find a flat here.; It's hard to find an apartment here.; It's difficult to find an apartment here.
Je suis sûr qu'elle viendra.; Je suis sûre qu'elle viendra.|I'm sure she'll come.; I'm sure that she'll come.
Ça a l'air délicieux.|That looks delicious.; It looks delicious.
Tu as l'air fatigué.; Tu as l'air fatiguée.|You look tired. (tu)
Je n'en peux plus.|I can't take it anymore.; I can't take any more.; I can't go on.
C'est dommage.|That's a pity.; It's a shame.; What a shame.; That's a shame.; What a pity.
Je me demande pourquoi il est parti.|I wonder why he left.
Elle s'entend bien avec sa sœur.|She gets on well with her sister.; She gets along well with her sister.
Je n'aime ni le thé ni le café.|I like neither tea nor coffee.; I don't like tea or coffee.; I don't like either tea or coffee.
Il me semble que c'est trop tard.|It seems to me that it's too late.; It seems to me it's too late.
J'espère que tu vas mieux.|I hope you're feeling better. (tu); I hope you're better.
Ça vaut la peine.|It's worth it.
Je suis en train de réfléchir.|I'm thinking.; I'm thinking about it.
Ce qui m'énerve, c'est le bruit.|What annoys me is the noise.; What gets on my nerves is the noise.
Je ne sais pas quoi faire.|I don't know what to do.
Elle se moque de moi.|She's making fun of me.; She's laughing at me.
Tu as de la chance !|You're lucky! (tu)`,
5: `
Je voudrais réserver une table pour deux personnes.|I would like to book a table for two.; I would like to reserve a table for two.; I would like to book a table for two people.; I would like to reserve a table for two people.
L'addition, s'il vous plaît.|The bill, please.; The check, please.
Est-ce qu'il y a une pharmacie près d'ici ?|Is there a pharmacy near here?; Is there a pharmacy nearby?; Is there a chemist near here?; Is there a chemist nearby?
Le vol a été annulé.|The flight was cancelled.; The flight was canceled.; The flight has been cancelled.; The flight has been canceled.
À quelle heure part le prochain train ?|What time does the next train leave?; When does the next train leave?
Je me suis perdu.; Je me suis perdue.|I'm lost.; I got lost.
Pouvez-vous m'indiquer le chemin ?|Can you show me the way? (vous); Could you show me the way?; Can you tell me the way?; Could you tell me the way?
Tournez à gauche au feu.|Turn left at the lights. (vous); Turn left at the traffic lights.; Turn left at the traffic light.
C'est à dix minutes à pied.|It's ten minutes on foot.; It's a ten-minute walk.; It's ten minutes' walk.
Il n'y a plus de chambres libres.|There are no more rooms available.; There are no rooms left.; There are no more free rooms.
Avez-vous une chambre pour ce soir ?|Do you have a room for tonight? (vous)
Le petit déjeuner est compris ?|Is breakfast included?
J'ai raté mon train.|I missed my train.
Je dois changer à Lyon.|I have to change at Lyon.; I have to change in Lyon.; I have to change trains in Lyon.
Un aller-retour pour Marseille, s'il vous plaît.|A return ticket to Marseille, please.; A round trip to Marseille, please.; A return to Marseille, please.
Ma valise n'est pas arrivée.|My suitcase hasn't arrived.; My suitcase didn't arrive.
Je suis allergique aux noix.|I'm allergic to nuts.
Qu'est-ce que vous me conseillez ?|What do you recommend? (vous); What would you recommend?; What do you advise?
Je vais prendre le plat du jour.|I'll have the dish of the day.; I'll have today's special.; I'm going to have the dish of the day.
On peut s'asseoir ici ?|Can we sit here?
La sortie est par là.|The exit is that way.; The exit is over there.
Il faut composter son billet.|You have to validate your ticket.; You must validate your ticket.; You have to stamp your ticket.
Appelez une ambulance !|Call an ambulance! (vous)
On m'a volé mon sac.|My bag has been stolen.; My bag was stolen.; Someone stole my bag.
Je voudrais louer une voiture.|I would like to rent a car.; I would like to hire a car.
Le musée est fermé le lundi.|The museum is closed on Mondays.
Il y a des embouteillages sur l'autoroute.|There are traffic jams on the motorway.; There are traffic jams on the highway.
Vous pouvez parler plus lentement ?|Can you speak more slowly? (vous); Could you speak more slowly?
Je ne suis pas d'ici.|I'm not from here.
Combien de temps faut-il pour aller à l'aéroport ?|How long does it take to get to the airport?; How long does it take to go to the airport?
Je peux essayer cette veste ?|Can I try on this jacket?; Can I try this jacket on?
Vous l'avez en plus grand ?|Do you have it in a bigger size? (vous); Do you have it in a larger size?; Do you have it bigger?
C'est trop petit pour moi.|It's too small for me.
Je regarde seulement, merci.|I'm just looking, thanks.; I'm just looking, thank you.
Où sont les toilettes ?|Where are the toilets?; Where is the toilet?; Where is the bathroom?; Where are the restrooms?
Je n'ai pas de monnaie.|I don't have any change.; I have no change.
Le guichet est fermé.|The ticket office is closed.; The counter is closed.
Faites attention à la marche.|Mind the step. (vous); Watch the step.; Watch your step.
J'ai une réservation au nom de Martin.|I have a reservation in the name of Martin.; I have a booking in the name of Martin.; I have a reservation under the name Martin.
Bon voyage !|Have a good trip!; Have a nice trip!; Safe travels!`,
6: `
Il faut que tu viennes avec moi.|You have to come with me. (tu); You need to come with me.; You must come with me.
Je veux que vous soyez à l'heure.|I want you to be on time. (vous)
Bien qu'il soit malade, il travaille.|Although he is ill, he works.; Although he is sick, he is working.; Although he is ill, he is working.; Although he is sick, he works.
Si j'avais le temps, je voyagerais plus.|If I had the time, I would travel more.; If I had time, I would travel more.
Si j'avais su, je serais venu.; Si j'avais su, je serais venue.|If I had known, I would have come.
Je le lui ai déjà dit.|I've already told him.; I've already told her.; I already told him.; I already told her.
Donne-le-moi !|Give it to me! (tu); Give me it!
Ne me le dis pas !|Don't tell me! (tu)
J'en ai acheté trois.|I bought three of them.; I bought three.
Elle y pense souvent.|She often thinks about it.; She thinks about it often.
C'est le film dont je t'ai parlé.|It's the film I told you about. (tu); That's the film I told you about.; It's the movie I told you about.; That's the movie I told you about.
La ville où je suis né est petite.; La ville où je suis née est petite.|The town where I was born is small.; The city where I was born is small.; The town I was born in is small.
Je cherche quelqu'un qui parle chinois.|I'm looking for someone who speaks Chinese.
C'est la raison pour laquelle je suis venu.; C'est la raison pour laquelle je suis venue.|That's the reason why I came.; That's the reason I came.; That's why I came.
Il m'a demandé si je venais.|He asked me if I was coming.; He asked me whether I was coming.
Elle a dit qu'elle serait en retard.|She said she would be late.; She said that she would be late.
J'aurais dû t'appeler.|I should have called you. (tu)
Tu aurais pu me prévenir.|You could have warned me. (tu); You could have told me.
Je me suis fait couper les cheveux.|I had my hair cut.; I got my hair cut.; I got a haircut.
Il fait réparer sa voiture.|He's having his car repaired.; He's getting his car repaired.; He's having his car fixed.; He's getting his car fixed.
En arrivant, j'ai vu Marie.|When I arrived, I saw Marie.; On arriving, I saw Marie.; As I arrived, I saw Marie.
Il chante en prenant sa douche.|He sings while taking a shower.; He sings while he takes a shower.; He sings in the shower.
Plus je travaille, plus je suis fatigué.; Plus je travaille, plus je suis fatiguée.|The more I work, the more tired I am.; The more I work, the more tired I get.
Je ne pense pas qu'il ait raison.|I don't think he's right.
Avant que tu partes, appelle-moi.|Before you leave, call me. (tu); Call me before you leave.
Je parle lentement pour que tu comprennes.|I speak slowly so that you understand. (tu); I speak slowly so you understand.; I'm speaking slowly so that you understand.; I'm speaking slowly so you understand.
Quoi qu'il arrive, je serai là.|Whatever happens, I'll be there.
Je n'ai vu personne.|I didn't see anyone.; I didn't see anybody.; I saw nobody.; I saw no one.
Personne ne m'a appelé.; Personne ne m'a appelée.|Nobody called me.; No one called me.; Nobody has called me.
Il n'a que dix euros.|He only has ten euros.; He has only ten euros.
Je ne fume plus.|I don't smoke anymore.; I don't smoke any more.; I no longer smoke.
C'est à toi de décider.|It's up to you to decide. (tu); It's up to you.; It's your decision.
Ça fait trois ans que j'habite ici.|I've lived here for three years.; I've been living here for three years.
Il se rend compte de son erreur.|He realises his mistake.; He realizes his mistake.; He is realising his mistake.; He is realizing his mistake.
Les lettres que j'ai écrites sont sur le bureau.|The letters I wrote are on the desk.; The letters that I wrote are on the desk.; The letters I've written are on the desk.
Il se peut qu'il pleuve demain.|It may rain tomorrow.; It might rain tomorrow.
Je me souviens de toi.|I remember you. (tu)
On dirait qu'il va neiger.|It looks like it's going to snow.; It looks as if it's going to snow.; It seems like it's going to snow.
Tu veux que je t'aide ?|Do you want me to help you? (tu); Shall I help you?
Dès que j'aurai fini, je te rejoindrai.|As soon as I've finished, I'll join you. (tu); As soon as I finish, I'll join you.; As soon as I'm done, I'll join you.`,
};

function hash(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); }
const strip = s => s.replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
export const SENTENCES = [];
for (const L of LEVELS) {
  for (const line of RAW[L.id].trim().split("\n")) {
    const [fr, en] = line.split("|");
    const frs = fr.split(";").map(s => s.trim()), ens = en.split(";").map(s => s.trim());
    const hint = (ens[0].match(/\(([^)]*)\)/) || [])[1] || "";
    SENTENCES.push({ id: hash(frs[0]), level: L.id, rank: SENTENCES.length, fr: frs, en: ens.map(strip), hint });
  }
}
export const SENT = Object.fromEntries(SENTENCES.map(s => [s.id, s]));
export const LEVEL = Object.fromEntries(LEVELS.map(l => [l.id, l]));
