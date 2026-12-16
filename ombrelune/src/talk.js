// Conversations vivantes : sujets (nouvelles, confidences), amitié et cadeaux,
// discussions entre habitants, réactions à la magie. S = état sauvegardé.

const pick = (a) => a[Math.floor(Math.random() * a.length)];

// paliers d'amitié : cœurs affichés, confidences débloquées, cadeaux
export const hearts = (a) => (a >= 7 ? 3 : a >= 4 ? 2 : a >= 2 ? 1 : 0);
const bioTier = (a) => (a >= 7 ? 2 : a >= 3 ? 1 : 0);
const GIFT_AT = [3, 7];

// par habitant : voix (phrase avant une nouvelle), confidences (3 paliers), cadeaux, au revoir, réactions à la magie
export const TALK = {
  lucien: {
    voice: 'Les chansons voyagent vite, et les nouvelles encore plus.',
    bio: ['Moi ? Lucien, barde de mon état. Je chante les nouvelles, les légendes… et parfois les deux en même temps.',
      'Mon père était un elfe de la Citadelle, ma mère chantait dans les tavernes de Brumeval. J’ai hérité des oreilles de l’un et de la voix de l’autre.',
      'Entre nous, je cherche une rime à « Foudrepierre » depuis des années. « Tonnerre », c’est trop facile. Si une idée vous vient, l’ami…'],
    gifts: [{ t: 'Tenez, l’ami : les pièces que le public m’a lancées ce soir. Vous en ferez meilleur usage que moi.', gold: 30 },
      { t: 'Pour vous, ma corde de luth tressée d’argent lunaire. On dit qu’elle redonne courage à qui l’entend vibrer.', potions: 1, ethers: 1, xp: 40 }],
    bye: ['À la prochaine chanson !', 'Que vos pas soient légers !'],
    react: ['Hé ! Pas près de mon luth !', 'Ma ballade va prendre feu !'],
  },
  berthe: {
    voice: 'Les commères du lavoir ne parlent que de ça.',
    bio: ['Berthe, fermière depuis toujours. Mes poules, mon potager, ma soupe aux orties. C’est tout, et c’est déjà beaucoup.',
      'Mon défunt mari, Anselme, disait que mes poules étaient plus malignes que lui. Il n’avait pas tort, le pauvre homme.',
      'Depuis que le ciel tourbillonne, mes poules pondent des œufs bleus. Margot dit qu’ils soignent la toux. Moi, je dis qu’ils sont bons en omelette.'],
    gifts: [{ t: 'Tenez, mon petit, deux œufs bleus tout frais. Gobés crus, ils vous remettent d’aplomb, croyez-moi !', potions: 1 },
      { t: 'Vous êtes de la famille, maintenant. Prenez mes économies de foire. Si, si, j’insiste !', gold: 45, potions: 1 }],
    bye: ['Bonne nuit, mon petit !', 'Couvrez-vous, il fait frais.'],
    react: ['Vous allez effrayer mes poules !', 'Doucement, malheureux !'],
  },
  gaspard: {
    voice: 'Les clients bavardent pendant que je frappe. J’entends tout.',
    bio: ['Gaspard, forgeron. Mon père était forgeron, son père aussi. Le marteau, c’est de famille.',
      'J’ai forgé l’épée de Sire Aldric il y a trente ans. Elle a tenu plus longtemps que ses genoux, hé hé.',
      'Le feu de ma forge vient du phare, vous savez. Une braise rapportée par mon arrière-grand-père. Tant qu’il brûle, Brumeval tient debout.'],
    gifts: [{ t: 'Tenez, j’ai poli la pointe de votre bâton pendant que vous parliez. Ça ne coûte rien… cette fois.', xp: 30, ethers: 1 },
      { t: 'Deux fioles trempées dans l’eau de la forge. Un vieux remède de forgeron : ça brûle, puis ça guérit.', potions: 2 }],
    bye: ['Revenez quand vous voulez, la forge ne ferme jamais.', 'Que votre bâton reste droit !'],
    react: ['Gardez vos étincelles pour la forge !', 'Hé ! J’ai déjà assez chaud comme ça !'],
  },
  margot: {
    voice: 'Mes clientes me confient tous leurs secrets, avec leurs rhumatismes.',
    bio: ['Margot, herboriste. Je soigne les toux, les rhumes et les cœurs brisés. Pour ces derniers, il faut beaucoup de tisane.',
      'J’ai appris les plantes avec Zéphyrin, il y a bien trop longtemps. Il était déjà distrait. Il goûtait déjà ses potions.',
      'Moustache n’est pas un chat ordinaire. Il voit les Ombres avant tout le monde. Quand il gronde, je ferme les volets.'],
    gifts: [{ t: 'Prenez cette sève de lune, je l’ai distillée moi-même. Elle rend la magie aux esprits fatigués.', ethers: 2 },
      { t: 'Mon baume secret : ortie, mandragore et une larme de rosée bleue. Ne le dites pas à Zéphyrin.', potions: 2, xp: 30 }],
    bye: ['Couvrez-vous bien, la brume pique.', 'Bonne route, jeune Errant.'],
    react: ['Mes vieux os n’aiment pas ça !', 'Par la sauge ! Attention !'],
  },
  zephyrin: {
    voice: 'Les étoiles murmurent, et les champignons répètent tout.',
    bio: ['Zéphyrin, mage de la Clairière, maître des potions et… euh… goûteur officiel de soupe. De potion !',
      'Jadis, j’enseignais à la Citadelle d’Astrelune. Puis le vortex s’est ouvert, et j’ai préféré la compagnie des champignons. Ils ne posent pas de questions.',
      'Un secret : je n’ai jamais su faire de soupe. Toutes mes soupes sont des potions. C’est pour ça qu’elles chantent.'],
    gifts: [{ t: 'Tenez, deux flacons de ma… potion du jour. Elle rend la magie. Et peut-être un peu la vue en couleurs.', ethers: 2 },
      { t: 'Une pincée de poussière d’étoile pour votre bâton. Non, ne la respirez pas !', xp: 60 }],
    bye: ['Ne marchez pas sur les champignons en partant !', 'Que les étoiles vous guident… et pas les feux follets.'],
    react: ['Pas dans ma soupe ! …Ma potion !', 'Joli sort. Mauvais endroit.'],
  },
  ysolde: {
    voice: 'Du haut du phare, on voit tout le royaume. Et le vent rapporte tout le reste.',
    bio: ['Ysolde, gardienne du Phare des Lunes. Ma famille veille sur cette flamme depuis sept générations.',
      'Les nuits sans lumière, j’entends des voix dans le vent du large. Ce sont les marins perdus. Ils cherchent le phare.',
      'Quand la Flamme s’est éteinte, j’ai cru que tout était fini. Puis vous êtes arrivé. Je ne crois pas au hasard, Errant.'],
    gifts: [{ t: 'Prenez cette huile de phare. Elle brûle bleu… et elle soigne les brûlures, curieusement.', potions: 1, ethers: 1 },
      { t: 'Un éclat de verre de l’ancienne lanterne. Il garde un peu de lumière. Qu’il éclaire votre route.', xp: 60, gold: 30 }],
    bye: ['Que la lumière vous garde.', 'Le vent tourne. Prenez garde.'],
    react: ['Pas de feu près de la lanterne !', 'Doucement ! Les falaises sont fragiles.'],
  },
  aldric: {
    voice: 'Un vieux soldat garde toujours les oreilles ouvertes.',
    bio: ['Aldric, dernier chevalier de la Garde d’Astrelune. Le dernier, oui. Les autres reposent sous les pierres du cimetière.',
      'J’avais vingt ans quand la Citadelle a fermé ses portes. J’étais de garde, cette nuit-là. Je n’ai jamais su ce que j’aurais pu faire.',
      'Vous me rappelez mon écuyer, Bastien. Même regard têtu. Il serait fier de vous voir… ou jaloux, ce petit gredin.'],
    gifts: [{ t: 'Prenez ceci : la solde d’un chevalier. Il n’en reste pas beaucoup, mais elle est honnête.', gold: 40 },
      { t: 'L’insigne de la Garde d’Astrelune. Le dernier. Il est à vous, chevalier.', xp: 80, potions: 1 }],
    bye: ['Que la Lune vous garde.', 'Gardez votre garde haute, Errant.'],
    react: ['Rangez ça, Errant. Gardez-le pour les Ombres.', 'Par la Garde ! Visez ailleurs !'],
  },
  tobias: {
    voice: 'La rivière charrie des nouvelles de tout le royaume.',
    bio: ['Tobias. Je pêche. Enfin, j’attends. Pêcher, c’est surtout attendre.',
      'J’ai pêché un poisson-lune, une fois. Grand comme une barque, il brillait comme une lanterne. Je l’ai relâché. Il m’a fait un clin d’œil, je le jure.',
      'Ma femme est partie sur la mer, il y a des années. Les nuits calmes, je crois voir sa lanterne au loin. C’est pour ça que je reste près de l’eau.'],
    gifts: [{ t: 'Tenez, une truite fumée. Ça tient au corps, croyez-moi.', potions: 1 },
      { t: 'Mon vieux flotteur porte-bonheur. Il ne m’a jamais apporté de poisson, mais il m’a toujours ramené à la maison.', xp: 50, gold: 25 }],
    bye: ['Faites pas de bruit en partant.', 'Bonne pêche… euh, bonne route.'],
    react: ['Vous faites fuir les poissons !', 'Chut ! Pas de magie au bord de l’eau !'],
  },
  sentinel: {
    voice: 'Les étoiles parlent. Je répète.',
    bio: ['Je suis la Sentinelle. Je garde. Je ne dors pas. Je ne mange pas. Je n’ai pas d’avis sur la soupe.',
      'Jadis, j’étais un homme. J’ai juré de garder cette porte jusqu’au retour de la lumière. Le serment a gardé mon corps, pas mon nom.',
      '…Merci de me parler, Porteur d’Étoiles. Cela faisait trois siècles.'],
    bye: ['…', 'Allez.'],
    react: ['…'],
  },
  grik: {
    voice: 'Grik sait des choses. D’habitude, c’est payant… aujourd’hui, Grik est généreux.',
    bio: ['Grik ! Colporteur, négociant, homme d’affaires. Gobelin d’affaires. C’est pareil.',
      'Grik a vendu une cuillère au roi des gobelins. Une cuillère ! Le roi voulait une fourchette. Grik est très doué.',
      'Entre nous, la grande perche… Grik garde ses pièces pour une vraie boutique. Avec un toit. Et une porte. Les portes, c’est le luxe.'],
    gifts: [{ t: 'Tenez, la grande perche. Un cadeau de Grik. Gratuit ! …Ne le dites à personne, ça abîmerait la réputation de Grik.', potions: 1 },
      { t: 'Grik vous donne… une pièce. Non, deux. Non… tout ça. Grik a le cœur qui fond, c’est terrible pour les affaires.', gold: 60 }],
    bye: ['Revenez avec des pièces !', 'Grik vous attend ! Avec des prix !'],
    react: ['Aïe ! La marchandise !', 'Pas touche à l’échoppe !'],
  },
  elara: {
    voice: 'La forêt murmure, et j’écoute.',
    bio: ['Elara, rôdeuse des Bois-Lumière. Je veille sur les sentiers, pour que les voyageurs en ressortent… vivants.',
      'Les feux follets étaient mes amis, autrefois. Depuis le vortex, ils mentent. Je ne sais pas qui le leur a appris.',
      'J’ai grandi dans les branches du grand arbre, au cœur de la forêt. Si vous trouvez une plume d’argent au pied d’un tronc, c’est un salut de ma part.'],
    gifts: [{ t: 'Prenez cette sève de luciole. Elle éclaire l’esprit et rend la magie.', ethers: 2 },
      { t: 'Une flèche d’argent elfique. Elle ne rate jamais sa cible. Gardez-la pour le jour où vous en aurez besoin.', xp: 70 }],
    bye: ['Marchez sans bruit.', 'Que les feuilles vous cachent.'],
    react: ['Baissez votre bâton. La forêt n’aime pas le feu.', 'Assez ! Vous effrayez les lucioles.'],
  },
  faelan: {
    voice: 'Les nouvelles vont et viennent. Les elfes, eux, restent.',
    bio: ['Faelan, des Elfes d’Astrelune. Nous vivions dans la Citadelle, avant. Nous vivons ici, maintenant. Ce n’est pas pareil.',
      'J’ai trois cent douze ans. Nyssa dit que je fais mon âge. Je ne sais pas si c’est un compliment.',
      'Je fais semblant de ne pas entendre les étoiles, pour faire enrager Nyssa. En vérité, elles chantent faux. Ne lui dites rien.'],
    gifts: [{ t: 'Un fruit de lune, cueilli dans les jardins de la Citadelle, avant… tout ça. Il en reste peu. Mangez-le.', potions: 1, ethers: 1 },
      { t: 'Ce vieux traité d’astronomie elfique. Les humains n’y comprennent rien, mais vous… vous apprendrez.', xp: 70 }],
    bye: ['Hm. Bonne route.', 'Que les étoiles vous soient clémentes.'],
    react: ['Les humains et leur magie bruyante…', 'Était-ce vraiment nécessaire ?'],
  },
  nyssa: {
    voice: 'Les étoiles me l’ont chanté cette nuit.',
    bio: ['Nyssa. J’écoute les étoiles. Elles chantent, vous savez. Faelan prétend que non, mais il n’écoute rien.',
      'Chaque Éclat d’Étoile chante une note différente. Réunis, ils forment une mélodie. La porte de la Citadelle s’ouvre à cette mélodie.',
      'Faelan est un grincheux, mais c’est mon grincheux. Deux cents ans que je le supporte. Encore deux cents, et je l’épouse.'],
    gifts: [{ t: 'Tenez, une goutte de rosée étoilée. Elle chante un peu quand on la boit. C’est normal.', ethers: 1, potions: 1 },
      { t: 'Écoutez… voilà. Je vous ai appris la note de votre étoile. Vous l’entendrez toujours, maintenant.', xp: 70 }],
    bye: ['Écoutez le ciel, en marchant.', 'Bonne nuit, voyageur !'],
    react: ['Oh ! C’était presque joli.', 'Hé ! Vous avez fait fuir une étoile !'],
  },
  pikk: {
    voice: 'Pikk a entendu un truc. Pikk a de grandes oreilles !',
    bio: ['Pikk ! Gobelin, danseur, et grand chasseur de pièces de fontaine.',
      'Pikk danse depuis tout petit. Les autres gobelins se moquaient. Pikk a dansé plus fort, et maintenant les autres dansent aussi. Pikk gagne toujours.',
      'Pikk a peur du noir. Chut ! Ici, c’est toujours la nuit, alors Pikk danse pour ne pas y penser.'],
    gifts: [{ t: 'Pikk donne une pièce de la fontaine ! Elle porte bonheur. Peut-être. Pikk sait pas.', gold: 20 },
      { t: 'Pikk t’apprend la danse de Pikk ! Tu bouges les pieds, tu bouges les bras… Voilà ! Tu es presque un gobelin !', xp: 50 }],
    bye: ['Hé hé ! Reviens danser !', 'Salut, la grande perche !'],
    react: ['Aïe ! Pikk a rien fait !', 'Hé hé ! Encore !'],
  },
  zogg: {
    voice: 'Zogg surveille, donc Zogg sait.',
    bio: ['Zogg. Gobelin. Gardien. Zogg garde Pikk, pour qu’il fasse pas de bêtises. C’est dur.',
      'Zogg voulait être chevalier, comme le vieux Aldric. Mais les armures, c’est trop grand. Zogg met un seau sur la tête, c’est pareil.',
      'Zogg aime bien les grands, en fait. Les grands, c’est gentil. Sauf le géant de pierre. Lui, Zogg l’aime pas.'],
    gifts: [{ t: 'Zogg a trouvé ça au cimetière. C’est une potion. Ou du poison. Zogg pense potion.', potions: 1 },
      { t: 'Zogg donne ses économies. Pas le seau. Le seau, Zogg le garde. Prends.', gold: 35, ethers: 1 }],
    bye: ['Zogg te surveille. Gentiment.', 'Grr… au revoir.'],
    react: ['Pas de magie ici ! Zogg l’a dit !', 'Grrr !'],
  },
  villager: {
    voice: 'Au Corbeau Bleu, on ne parle que de ça.',
    bio: ['Moi ? Oh, rien d’extraordinaire. Je vis à Brumeval depuis toujours, comme mes parents avant moi.',
      'On ne voit plus le soleil depuis si longtemps que les enfants croient que c’est une légende.',
      'Avant votre arrivée, plus personne n’osait sortir la nuit. Maintenant, on se promène.'],
    bye: ['Bonne nuit !', 'Bonne route, voyageur !'],
    react: ['Hé ! Attention avec ça !', 'Vous êtes fou ?!', 'Au secours !'],
  },
};

// nouvelles utiles selon l'avancée de la partie : [priorité, phrase]
function hints(S) {
  const q = S.quests, f = S.flags, out = [];
  const has = (k) => q[k] && !q[k].done, done = (k) => q[k] && q[k].done;
  if (!q.main1) out.push([3, 'Lucien le barde cherche quelqu’un d’assez brave pour aider le vieux Zéphyrin. Il joue du luth au village.']);
  else if (has('main1')) out.push([3, 'Zéphyrin, le sorcier, vous attend dans la Clairière : au sud, après le pont de la Gorge des Lueurs.']);
  else if (has('main2')) {
    if (q.main2.step === 0) out.push([3, `Les champignons luminescents poussent dans le Bois-Lumière, au sud. Il en faut un bleu, un rose et un vert, et vous en avez ${f.mushrooms || 0}.`]);
    else if (q.main2.step === 1) out.push([3, f.askedTobias ? 'L’Écaille de Lune brille dans les hauts-fonds, juste à l’est du pont, côté village.' : 'Pour l’Écaille de Lune, demandez à Tobias, le pêcheur qui campe sous le pont.']);
    else out.push([3, 'Zéphyrin attend ses ingrédients dans la Clairière. Sa potion refroidit, paraît-il.']);
  } else if (has('main3')) out.push([3, ['Ysolde, la gardienne du phare, a besoin d’aide à la Pointe-aux-Lunes, tout à l’est.',
    'La Braise Éternelle repose sur l’autel des Ruines de Vieille-Garde, au sud-ouest. Les Ombres la gardent.',
    'Il faut monter au sommet du phare et déposer la Braise Éternelle dans la lanterne.'][Math.min(2, q.main3.step)]]);
  else if (has('main4')) out.push([3, q.main4.step === 0 ? 'Sire Aldric vous attend au Hameau-de-Pierre, au nord-ouest, au pied de la colline du Colosse.'
    : 'Le Colosse a des cristaux sur le front et les mains : c’est là qu’il faut frapper. Et buvez vos potions à temps !']);
  if (!q.hens) out.push([2, 'Berthe la fermière a perdu ses cinq poules pendant l’orage d’étoiles. Elle cherche de l’aide.']);
  if (!q.cat) out.push([2, 'Margot l’herboriste ne dort plus : son chat, Moustache, a disparu depuis trois nuits.']);
  if (!q.shades) out.push([2, 'Sire Aldric récompense ceux qui chassent les Ombres du cimetière, près du Hameau-de-Pierre.']);
  if (!done('shards')) out.push([1, `Dix Éclats d’Étoile sont tombés sur le royaume. La Sentinelle, devant la Citadelle au nord, les réclame${S.shards ? `. Vous en portez ${S.shards}` : ''}.`]);
  if (!(S.spells && S.spells.nova)) out.push([1, 'On raconte qu’une grotte se cache derrière la cascade, tout au bout de la gorge, à l’ouest.']);
  if (!f.lucky) out.push([1, 'Grik, le colporteur gobelin du marché, vend une patte de lapin dorée. Elle attirerait l’or, paraît-il.']);
  if (S.boss === 'dead') out.push([1, 'Depuis la chute du Colosse, les étoiles filantes tombent plus doucement. Même les gobelins sont de bonne humeur.']);
  return out;
}
// une nouvelle pas encore entendue récemment (told : mémoire de la session)
export function newsLine(id, S, told) {
  const hs = hints(S).sort((a, b) => b[0] - a[0]);
  let h = hs.find(([, t]) => !told.includes(t)) || (hs.length ? pick(hs) : [0, 'Rien de neuf sous la lune.']);
  h = h[1];
  told.push(h); if (told.length > 6) told.shift();
  const T = TALK[id] || TALK.villager;
  return `${T.voice} ${h}`;
}
export function bioLine(id, S) {
  const T = TALK[id] || TALK.villager;
  return T.bio[bioTier((S.aff && S.aff[id]) || 0)];
}
export const byeLine = (id) => pick((TALK[id] || TALK.villager).bye);
export const reactLine = (id) => pick((TALK[id] || TALK.villager).react);

// cadeau d'amitié dû (paliers 3 et 7), ou null
export function giftDue(id, S) {
  const T = TALK[id];
  if (!T || !T.gifts) return null;
  const got = (S.gifts && S.gifts[id]) || 0, a = (S.aff && S.aff[id]) || 0;
  if (got >= T.gifts.length || a < GIFT_AT[got]) return null;
  return { ...T.gifts[got], tier: got + 1 };
}

// sujets proposés à la fin d'une conversation (boucle jusqu'à « Au revoir »)
export function hubChoices(id, S, told) {
  const news = newsLine(id, S, told), bio = bioLine(id, S);
  const build = (asked) => {
    const ch = [];
    if (!asked.news) ch.push({ t: 'Quelles nouvelles ?', then: [line(news, { ...asked, news: 1 })] });
    if (!asked.bio) ch.push({ t: 'Parlez-moi de vous.', then: [line(bio, { ...asked, bio: 1 })] });
    ch.push({ t: 'Au revoir.' });
    return ch;
  };
  const line = (t, asked) => { const ch = build(asked); return ch.length > 1 ? { t, choices: ch } : { t }; };
  return build({});
}

// discussions entre habitants (bulles alternées quand le héros passe à proximité)
export const CHATS = [
  { ids: ['faelan', 'nyssa'], scripts: [
    [['nyssa', 'Tu les entends, Faelan ? Les étoiles tombées chantent encore.'], ['faelan', 'Je n’entends que le vent, Nyssa.'], ['nyssa', 'Parce que tu parles trop.'], ['faelan', '…']],
    [['faelan', 'Le vortex a encore grandi cette nuit.'], ['nyssa', 'Les humains ne lèvent jamais les yeux au ciel.'], ['faelan', 'Celui-là, si. Regarde.']],
    [['nyssa', 'Tu crois que la Citadelle rouvrira un jour ?'], ['faelan', 'Quand dix étoiles seront réunies. C’est gravé sur la porte.'], ['nyssa', 'Tu sais lire l’ancien elfique, toi ?'], ['faelan', 'Non. Mais la Sentinelle le répète assez fort.']],
    [['faelan', 'Ces gobelins ont encore pêché des pièces dans la fontaine.'], ['nyssa', 'Ils les ont dépensées au marché. Ça revient au même.'], ['faelan', 'C’est pire.']],
    { when: (S) => S.boss === 'dead', lines: [['nyssa', 'Écoute, Faelan… le ciel s’est apaisé.'], ['faelan', 'Enfin un peu de silence.'], ['nyssa', 'Grincheux.'], ['faelan', 'Heureux grincheux.']] },
  ] },
  { ids: ['pikk', 'zogg'], scripts: [
    [['pikk', 'Zogg ! Zogg ! Regarde Pikk danser !'], ['zogg', 'Zogg regarde. Zogg a mal aux yeux.'], ['pikk', 'Hé hé ! C’est l’effet de la beauté !']],
    [['zogg', 'Pikk a pris la pièce de la fontaine ?'], ['pikk', 'Pikk a… EMPRUNTÉ la pièce.'], ['zogg', 'Zogg veut la moitié.'], ['pikk', 'Pikk te donne le trou du milieu.']],
    [['pikk', 'Le géant de pierre, il mange les gobelins ?'], ['zogg', 'Seulement les petits.'], ['pikk', '…Pikk est grand. Pikk est très grand.']],
    [['zogg', 'Oncle Grik dit qu’il faut vendre des trucs.'], ['pikk', 'Quels trucs ?'], ['zogg', 'Des trucs. Qui viennent de nulle part.'], ['pikk', 'Ah ! Les meilleurs trucs.']],
    { when: (S) => S.boss === 'dead', lines: [['pikk', 'Le géant de pierre est tombé ! Pikk danse la danse de la victoire !'], ['zogg', 'C’est la même danse que d’habitude.'], ['pikk', 'Oui, mais en plus content !']] },
  ] },
  { ids: ['grik', 'pikk', 'zogg'], scripts: [
    [['grik', 'Pikk ! Arrête de danser et viens vendre !'], ['pikk', 'Pikk vend de la danse !'], ['grik', 'Ça se vend pas, la danse, crétin !'], ['zogg', 'Alors c’est gratuit ?'], ['grik', 'Grrr… Grik est entouré d’idiots.']],
    [['grik', 'Zogg ! Qui a mangé la marchandise ?'], ['zogg', 'Le géant de pierre.'], ['grik', 'Le géant de pierre a des miettes sur le menton, peut-être ?'], ['pikk', 'Hé hé hé…']],
  ] },
  { ids: ['margot', 'gaspard'], scripts: [
    [['margot', 'Gaspard ! Encore ce vacarme à cette heure-ci !'], ['gaspard', 'Il est toujours cette heure-ci, Margot. C’est la nuit !'], ['margot', 'Raison de plus pour dormir !']],
    [['gaspard', 'Margot, ta tisane d’hier… j’ai vu des étoiles.'], ['margot', 'C’était le but, mon grand.']],
    { when: (S) => !(S.quests.cat && S.quests.cat.done), lines: [['gaspard', 'Toujours pas de nouvelles de Moustache ?'], ['margot', 'Non… il aimait tant regarder la mer.'], ['gaspard', 'Il reviendra. Les chats reviennent toujours.']] },
  ] },
];
