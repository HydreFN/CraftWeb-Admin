// Quêtes et dialogues (français). S = état de la partie (sauvegardé).
export const NPC_NAMES = {
  lucien: 'Lucien le Barde', berthe: 'Berthe la Fermière', gaspard: 'Gaspard le Forgeron', margot: 'Margot l’Herboriste',
  zephyrin: 'Zéphyrin le Sorcier', ysolde: 'Ysolde, Gardienne du Phare', aldric: 'Sire Aldric', tobias: 'Tobias le Pêcheur',
  sentinel: 'La Sentinelle d’Astrelune', villager: 'Villageois',
  grik: 'Grik le Colporteur', elara: 'Elara, Rôdeuse elfe', faelan: 'Faelan l’Elfe', nyssa: 'Nyssa l’Elfe', pikk: 'Pikk le Gobelin', zogg: 'Zogg le Gobelin',
};

export const QUESTS = {
  main1: { title: 'L’Appel du Bois-Lumière', kind: 'main', steps: ['Parler à Zéphyrin dans la Clairière (au sud, après le pont)'] },
  main2: { title: 'Potion de Clairvoyance', kind: 'main', steps: ['Cueillir les 3 champignons luminescents (bleu, rose, vert)', 'Trouver l’Écaille de Lune près de la rivière (demander à Tobias)', 'Rapporter les ingrédients à Zéphyrin'] },
  main3: { title: 'La Flamme du Phare', kind: 'main', steps: ['Rejoindre Ysolde à la Pointe-aux-Lunes (à l’est)', 'Récupérer la Braise Éternelle dans les Ruines de Vieille-Garde (sud-ouest)', 'Rallumer la lanterne au sommet du phare'] },
  main4: { title: 'Le Colosse Foudrepierre', kind: 'main', steps: ['Retrouver Sire Aldric au Hameau-de-Pierre (nord-ouest)', 'Vaincre le Colosse Foudrepierre dans l’arène'] },
  hens: { title: 'Les Poules Fugueuses', kind: 'side', steps: ['Rattraper les 5 poules de Berthe dans le village', 'Retourner voir Berthe'] },
  cat: { title: 'Où est Moustache ?', kind: 'side', steps: ['Retrouver le chat de Margot (près de la plage, à l’est)', 'Ramener la nouvelle à Margot'] },
  shades: { title: 'Les Ombres du Cimetière', kind: 'side', steps: ['Dissiper 6 Ombres autour du Hameau-de-Pierre', 'Retourner voir Sire Aldric'] },
  shards: { title: 'Les Éclats d’Étoile', kind: 'side', steps: ['Réunir les 10 Éclats d’Étoile tombés sur le royaume', 'Les présenter à la Sentinelle d’Astrelune'] },
};

// renvoie l'étape courante (texte) d'une quête
export function questObjective(S, id) {
  const q = S.quests[id];
  if (!q || q.done) return null;
  const def = QUESTS[id];
  let txt = def.steps[Math.min(q.step, def.steps.length - 1)];
  if (id === 'main2' && q.step === 0) txt += ` (${S.flags.mushrooms || 0}/3)`;
  if (id === 'hens' && q.step === 0) txt += ` (${S.flags.hens || 0}/5)`;
  if (id === 'shades' && q.step === 0) txt += ` (${Math.min(6, S.flags.shadeKills || 0)}/6)`;
  if (id === 'shards' && q.step === 0) txt += ` (${S.shards}/10)`;
  return txt;
}

// cible (nom d'ancre) de l'objectif courant pour la boussole
export function questTarget(S, id) {
  const q = S.quests[id];
  if (!q || q.done) return null;
  switch (id) {
    case 'main1': return 'zephyrin';
    case 'main2': return q.step === 0 ? 'mushNext' : q.step === 1 ? (S.flags.askedTobias ? 'scale' : 'tobias') : 'zephyrin';
    case 'main3': return q.step === 0 ? 'ysolde' : q.step === 1 ? 'altar' : 'lhTop';
    case 'main4': return q.step === 0 ? 'aldric' : 'arena';
    case 'hens': return q.step === 0 ? 'henNext' : 'berthe';
    case 'cat': return q.step === 0 ? 'cat' : 'margot';
    case 'shades': return q.step === 0 ? 'cemetery' : 'aldric';
    case 'shards': return q.step === 0 ? 'shardNext' : 'sentinel';
    default: return null;
  }
}

// Dialogues : renvoie une liste de répliques { t: texte, who?: id, choices?: [{t, then?: [...], act?: 'id'}], act?: 'id' }
export function dialogue(id, S, G) {
  const q = S.quests, f = S.flags, met = !!(S.met && S.met[id]);
  const has = (k) => q[k] && !q[k].done, done = (k) => q[k] && q[k].done;
  switch (id) {
    case 'lucien': {
      if (!q.main1) return [
        { t: 'Ah ! Un voyageur ! Bienvenue à Brumeval, où les lanternes ne s’éteignent jamais… enfin, presque jamais.' },
        { t: 'Vous avez vu le ciel ? Ce tourbillon d’étoiles grandit chaque nuit au-dessus de la Citadelle. Les anciens disent que c’est mauvais signe.' },
        { t: 'Le vieux Zéphyrin, le sorcier de la Clairière, cherche quelqu’un d’assez brave pour l’aider. Il vit au sud, après le pont de la Gorge des Lueurs.', choices: [
          { t: 'J’irai le voir.', act: 'startMain1', then: [{ t: 'Formidable ! Suivez la grand-rue vers le sud, passez le pont, puis le chemin du Bois-Lumière. Et méfiez-vous des feux follets !' }] },
          { t: 'Joue-moi plutôt un air.', then: [{ t: '♪ Sous la lune brisée, la lanterne veillait… ♪ Hum. Revenez quand vous voudrez, l’aventure attendra un peu.' }] },
        ] },
      ];
      if (done('main4')) return [{ t: 'Le Colosse est tombé ! J’écris déjà la ballade : « L’Errant et la Flamme du Phare ». Vous serez célèbre dans tout le royaume !' }];
      if (has('main1')) return [{ t: 'Zéphyrin vous attend dans la Clairière, au sud, après le pont. Suivez les champignons qui brillent !' }];
      if (done('main3')) return [{ t: 'Le phare brille de nouveau ! Écoutez… même le vent chante plus juste ce soir.' }];
      return [{ t: pick(['On raconte qu’un géant de pierre dort sous les collines du nord-ouest. Rien qu’une légende… n’est-ce pas ?', 'Gaspard vend d’excellentes potions. Moi, je vends des chansons. Les miennes sont gratuites !', 'Avez-vous trouvé des Éclats d’Étoile ? La Sentinelle de la Citadelle les collectionne, dit-on.']) }];
    }
    case 'berthe': {
      if (!q.hens) return [
        { t: 'Oh, misère de misère ! Mes cinq poules se sont échappées pendant l’orage d’étoiles filantes !' },
        { t: 'Elles se sont éparpillées dans tout le village. Pourriez-vous me les ramener ? Approchez-vous doucement et attrapez-les !', choices: [
          { t: 'Je m’en occupe.', act: 'startHens', then: [{ t: 'Que les étoiles vous bénissent ! Il y en a une qui adore la place du marché…' }] },
          { t: 'Plus tard, peut-être.' },
        ] },
      ];
      if (has('hens') && q.hens.step === 0) return [{ t: `Vous en avez déjà attrapé ${f.hens || 0} sur 5. Courage, elles ne sont pas bien malignes !` }];
      if (has('hens') && q.hens.step === 1) return [{ t: 'Toutes mes poulettes sont rentrées ! Tenez, des œufs frais… et quelques pièces. Vous l’avez bien mérité.', act: 'finishHens' }];
      return [{ t: pick(['Mes poules pondent des œufs bleus depuis que le ciel tourbillonne. C’est normal, ça ?', 'Prenez soin de vous, mon petit. La nuit est longue à Brumeval.']) }];
    }
    case 'gaspard': return [
      { t: pick(['Bienvenue à la forge ! Le feu ne dort jamais, et moi non plus.', 'Besoin d’équipement ? J’ai ce qu’il faut.', 'Ce bâton que vous portez… il a vu des choses. Je peux le renforcer.']) },
      { t: 'Que puis-je pour vous ?', choices: [{ t: 'Voir la boutique', act: 'shop' }, { t: 'Rien, merci.' }] },
    ];
    case 'margot': {
      if (!q.cat) return [
        { t: 'Bonsoir… pardonnez mes yeux rougis. Mon chat, Moustache, n’est pas rentré depuis trois nuits.' },
        { t: 'Il adore regarder la mer. Peut-être est-il allé vers la plage, près du phare, à l’est ?', choices: [
          { t: 'Je vais le chercher.', act: 'startCat', then: [{ t: 'Merci, merci ! Il est gris, avec de grands yeux verts. Il répond aux friandises… et à rien d’autre.' }] },
          { t: 'Désolé, je suis pressé.' },
        ] },
      ];
      if (has('cat') && q.cat.step === 0) return [{ t: 'Moustache… Il aime tant la plage, près de la Pointe-aux-Lunes. Ramenez-le-moi, je vous en prie.' }];
      if (has('cat') && q.cat.step === 1) return [{ t: 'Il est rentré tout seul en ronronnant ! Vous êtes un ange. Prenez cet Élixir de Vitalité, je l’ai préparé moi-même.', act: 'finishCat' }];
      return [{ t: pick(['Les champignons du Bois-Lumière soignent bien des maux… et en causent d’autres.', 'Moustache dort sur mes genoux. Merci encore.']) }];
    }
    case 'zephyrin': {
      if (!q.main1 || has('main1')) return [
        { t: 'Hm ? Ah ! Enfin ! Approchez, approchez… et ne marchez pas sur les champignons, ils sont susceptibles.' },
        { t: 'Je suis Zéphyrin. Je goûtais ma soupe… euh, ma potion. Écoutez : le vortex dans le ciel s’agrandit, et sous les collines, quelque chose s’éveille.' },
        { t: 'Pour voir ce qui se trame, il me faut une Potion de Clairvoyance. Rapportez-moi trois champignons luminescents — un bleu, un rose et un vert — ainsi qu’une Écaille de Lune.' },
        { t: 'Les champignons poussent dans le Bois-Lumière. Pour l’écaille, demandez à Tobias, le pêcheur qui campe sous le pont.', act: 'startMain2' },
      ];
      if (has('main2') && q.main2.step < 2) return [{ t: `Trois champignons (${f.mushrooms || 0}/3) et une Écaille de Lune (${f.scale ? 'trouvée' : 'pas encore'}). Ma soupe… euh, ma potion refroidit !` }];
      if (has('main2') && q.main2.step === 2) return [
        { t: 'Merveilleux ! Tout y est ! Voyons… une pincée de bleu, un soupçon de rose, le vert pour le goût… et l’écaille !', act: 'brew' },
        { t: '…Je vois ! Je vois ! Le Colosse Foudrepierre s’éveille ! Jadis, la Flamme du Phare des Lunes le gardait endormi… mais elle s’est éteinte.' },
        { t: 'Prenez ce savoir en échange de votre aide : je vous apprends le Feu Astral ! Utilisez-le avec le bouton de sort.' },
        { t: 'Allez trouver Ysolde, la gardienne du phare, à la Pointe-aux-Lunes, tout à l’est. Il faut rallumer la flamme !', act: 'finishMain2' },
      ];
      if (has('main3')) return [{ t: 'La Braise Éternelle repose sur l’autel des Ruines de Vieille-Garde, au sud-ouest. Les Ombres la gardent jalousement. Soyez prudent !' }];
      if (has('main4')) return [{ t: 'Le Colosse… Visez les cristaux qui brillent sur son front et ses mains. C’est là que bat son cœur de foudre.' }];
      if (done('main4')) return [{ t: 'Le ciel s’apaise enfin. Vous savez, il me reste de la soupe… euh, de la potion. Non ? Tant pis.' }];
      return [{ t: 'Hm hm. Les étoiles murmurent votre nom, jeune Errant.' }];
    }
    case 'tobias': {
      if (has('main2') && !f.scale) return [
        { t: 'Une Écaille de Lune ? Hé hé, ça faisait longtemps qu’on m’avait pas demandé ça.' },
        { t: 'Les poissons-lune en perdent parfois une dans les hauts-fonds, juste à l’est du pont, côté village. Ça brille comme un bout de ciel dans l’eau.', act: 'askTobias' },
      ];
      return [{ t: pick(['La rivière brille plus fort chaque nuit. Les poissons n’aiment pas ça… et moi non plus.', 'Chut… ça mord ! Ah non. C’était une étoile.', 'Vous avez vu la cascade, tout à l’ouest ? On dit qu’une grotte se cache à l’autre bout de la gorge.']) }];
    }
    case 'ysolde': {
      if (has('main3') && q.main3.step === 0) return [
        { t: 'Un visiteur ? Ici ? Le vieux Zéphyrin vous envoie, n’est-ce pas ?' },
        { t: 'Depuis que la Flamme s’est éteinte, la mer est noire et le ciel devient fou. Seule une Braise Éternelle peut la rallumer.' },
        { t: 'Il en reste une, sur l’autel des Ruines de Vieille-Garde, au sud-ouest du royaume. Rapportez-la et montez au sommet du phare.', act: 'main3Step1' },
      ];
      if (has('main3') && q.main3.step === 1) return [{ t: 'Les Ruines de Vieille-Garde sont au sud-ouest, au-delà du Bois-Lumière. Prenez le chemin des ruines depuis la forêt.' }];
      if (has('main3') && q.main3.step === 2) return [{ t: 'Vous l’avez ! Vite, montez au sommet du phare — l’escalier est à l’intérieur — et déposez la braise dans la lanterne.' }];
      if (done('main3')) return [{ t: 'Regardez la mer… elle brille de nouveau. Merci, Errant. Le Colosse est affaibli, mais il faudra l’affronter. Sire Aldric vous attend au Hameau-de-Pierre.' }];
      return [{ t: 'Le vent du large porte des voix, la nuit. Ne les écoutez pas.' }];
    }
    case 'aldric': {
      const out = [];
      if (has('main4') && q.main4.step === 0) return [
        { t: 'Halte ! Ah… vous êtes l’Errant dont parle tout le royaume. Moi, je suis Aldric, dernier chevalier de la Garde d’Astrelune.' },
        { t: 'Regardez cette colline. Ce visage de pierre… c’est le Colosse Foudrepierre. La lumière du phare l’a affaibli : ses cristaux sont exposés.' },
        { t: 'Entrez dans l’arène au pied de la colline quand vous serez prêt. Visez ses cristaux, esquivez ses mains et ses éclairs. Que la Lune vous garde !', act: 'main4Step1' },
      ];
      if (has('main4')) return [{ t: 'L’arène est juste au sud de la colline. Buvez une potion si besoin… le Colosse ne fait pas de quartier.' }];
      if (!q.shades) return [
        { t: 'Les Ombres rôdent autour du cimetière, toutes les nuits. Mes vieux os ne suffisent plus à les chasser.' },
        { t: 'Si vous en dissipez six, je vous donnerai l’Amulette d’Astrelune. Elle renforcera vos sorts.', choices: [
          { t: 'Marché conclu.', act: 'startShades' }, { t: 'Une autre fois.' },
        ] },
      ];
      if (has('shades') && q.shades.step === 1) return [{ t: 'Six Ombres dissipées ! Prenez cette amulette, vous l’avez gagnée.', act: 'finishShades' }];
      if (has('shades')) out.push({ t: `Encore un peu de courage : ${Math.min(6, f.shadeKills || 0)}/6 Ombres dissipées. Elles hantent le cimetière, à l’est du hameau.` });
      if (done('main4')) out.push({ t: 'Je n’aurais jamais cru voir ce jour. Le Colosse dort pour de bon. Vous avez l’étoffe d’un chevalier, Errant.' });
      if (!out.length) out.push({ t: 'Le hameau tient bon, grâce à vous.' });
      return out;
    }
    case 'sentinel': {
      if (!q.shards) return [
        { t: 'HALTE. Nul ne franchit la porte d’Astrelune sans la lumière des étoiles.' },
        { t: 'Dix Éclats d’Étoile sont tombés sur le royaume. Rapportez-les-moi, et la Citadelle s’ouvrira à vous.', act: 'startShards' },
      ];
      if (has('shards') && S.shards >= 10) return [{ t: 'Dix éclats. La lumière est complète. La porte… s’ouvre.', act: 'finishShards' }];
      if (has('shards')) return [{ t: `Vous portez ${S.shards} éclat${S.shards > 1 ? 's' : ''} sur 10. Cherchez encore. Les étoiles ne mentent pas.` }];
      return [{ t: 'La Citadelle vous est ouverte, Porteur d’Étoiles.' }];
    }
    case 'grik': return [
      { t: !met ? 'Psst ! Hé, la grande perche ! Oui, vous ! Grik, colporteur, pour vous servir. Grik a des merveilles, des vraies, pas volées… presque.' : pick(['Ah, le client préféré de Grik ! Enfin… le seul client de Grik cette semaine.', 'Grik vend, Grik achète pas. Grik a des principes.', 'Revoilà la grande perche ! Grik a gardé les meilleurs trucs pour vous.']) },
      { t: 'Alors, on regarde, on touche avec les yeux, on paye avec les pièces ?', choices: [{ t: 'Voir l’échoppe', act: 'shop' }, { t: 'Pas aujourd’hui.', then: [{ t: 'Pfff. Les humains… Revenez quand vos poches seront plus lourdes !' }] }] },
    ];
    case 'elara': {
      if (done('main4')) return [{ t: 'La forêt respire enfin. Les lucioles sont revenues par milliers. Les elfes se souviendront de vous, Errant.' }];
      return [
        { t: !met ? 'Doucement… la forêt écoute. Je suis Elara, rôdeuse des Bois-Lumière.' : pick(['Encore vous ? Les arbres disent que vous marchez plus légèrement qu’avant.', 'Vous revoilà. La forêt commence à reconnaître votre pas.']) },
        { t: f.mushrooms >= 3 || !has('main2') ? 'Méfiez-vous des feux follets entre les troncs : ils aiment égarer les voyageurs vers les ruines.' : 'Les champignons luminescents poussent au pied des grands arbres. Le bleu se cache à l’ouest du chemin, le rose à l’est, le vert tout au sud.' },
      ];
    }
    case 'faelan': return [...(met ? [] : [{ t: 'Un humain qui prend le temps de parler aux elfes ? Voilà qui est rare. Faelan, d’Astrelune.' }]), { t: pick(['Nos ancêtres ont construit la Citadelle avec les humains, avant que le vortex ne s’ouvre. Aujourd’hui, plus personne n’ose en franchir la porte.', 'Nyssa prétend que les étoiles tombées chantent la nuit. Je ne l’ai jamais entendu… mais je n’écoute pas assez, dit-elle.', 'Les elfes vivent longtemps, Errant. Assez pour voir les mêmes erreurs se répéter.']) }];
    case 'nyssa': return [...(met ? [] : [{ t: 'Bonsoir ! Ne faites pas attention à Faelan, il boude depuis un siècle. Moi, c’est Nyssa.' }]), { t: pick(['Écoutez… les Éclats d’Étoile chantent. Il y en a dix, éparpillés dans le royaume. La Sentinelle les attend.', 'J’ai vu une lueur derrière la cascade, tout au bout de la gorge. Une grotte, peut-être ?', 'Faelan est un grincheux. Mais un grincheux qui connaît chaque étoile par son nom.']) }];
    case 'pikk': return [...(met ? [] : [{ t: 'Hé hé ! Une grande perche ! Pikk, c’est Pikk. Pikk danse. Tu danses ?' }]), { t: pick(['Hé hé ! Pikk a trouvé une pièce dans la fontaine ! Pikk la garde. Pikk est riche !', 'Zogg dit que le géant de pierre mange les gobelins. Pikk dit que Zogg ment. Pikk espère.', 'Tu danses ? Pikk danse. Zogg danse mal. Pikk danse bien.']) }];
    case 'zogg': return [...(met ? [] : [{ t: 'Grrr… Zogg te surveille, la grande perche. …Zogg, c’est le nom. Bonjour.' }]), { t: pick(['Zogg pas parler aux grands. …Bon, Zogg parle un peu.', 'Grik, c’est l’oncle de Zogg. Il vend des trucs. Les trucs viennent de… nulle part. Voilà.', 'La nuit, les Ombres du cimetière hurlent. Zogg hurle plus fort. Elles partent.']) }];
    case 'villager': return [{ t: pick(['Belle nuit, n’est-ce pas ? Toutes les nuits sont belles, ici. Il n’y a que ça, des nuits.', 'Vous avez goûté la soupe de l’auberge du Corbeau Bleu ? Moi non plus. On dit qu’elle chante.', 'Ne vous approchez pas de la Citadelle sans raison. La Sentinelle ne plaisante pas.', 'Mes chandelles s’éteignent toutes seules quand le vortex tourne trop vite.', 'Bonne route, voyageur !']) }];
    default: return [{ t: '…' }];
  }
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// marqueur au-dessus d'un habitant : « ! » nouvelle quête, « ? » quelqu'un vous attend
export function questMark(id, S) {
  const q = S.quests, f = S.flags, has = (k) => q[k] && !q[k].done;
  switch (id) {
    case 'lucien': return !q.main1 ? '!' : null;
    case 'zephyrin': return has('main1') || (has('main2') && q.main2.step === 2) ? '?' : null;
    case 'tobias': return has('main2') && !f.scale && !f.askedTobias ? '?' : null;
    case 'ysolde': return has('main3') && q.main3.step === 0 ? '?' : null;
    case 'aldric': return (has('main4') && q.main4.step === 0) || (has('shades') && q.shades.step === 1) ? '?' : !q.shades ? '!' : null;
    case 'berthe': return !q.hens ? '!' : has('hens') && q.hens.step === 1 ? '?' : null;
    case 'margot': return !q.cat ? '!' : has('cat') && q.cat.step === 1 ? '?' : null;
    case 'sentinel': return !q.shards ? '!' : has('shards') && S.shards >= 10 ? '?' : null;
    default: return null;
  }
}

// boutiques : la forge de Gaspard et l'échoppe du gobelin Grik
export const SHOPS = {
  gaspard: [
    { id: 'potion', name: 'Potion de soin', desc: 'Rend 60 points de vie.', price: 20 },
    { id: 'ether', name: 'Éther bleu', desc: 'Rend 60 points de magie.', price: 15 },
    { id: 'staff', name: 'Renforcer le bâton', desc: '+25 % de dégâts magiques (3 niveaux).', price: 60, max: 3 },
    { id: 'charm', name: 'Talisman de fer', desc: '+25 points de vie maximum (2 niveaux).', price: 50, max: 2 },
  ],
  grik: [
    { id: 'potion2', name: 'Lot de deux potions', desc: '« Presque neuves. » Rendent chacune 60 points de vie.', price: 34 },
    { id: 'ether', name: 'Éther bleu (pas cher)', desc: 'Rend 60 points de magie. Grik jure qu’il n’est pas coupé.', price: 12 },
    { id: 'lucky', name: 'Patte de lapin dorée', desc: '+25 % d’or ramassé. Le lapin ne l’a pas vendue de son plein gré.', price: 80, max: 1 },
  ],
};
export const SHOP = SHOPS.gaspard;

// petites phrases lancées au passage du héros (bulles)
const BARKS = {
  lucien: ['♪ Sous la lune brisée… ♪', 'Une chanson, l’ami ?', 'Les étoiles dansent, ce soir !', '♪ Tra-la-lune, tra-la-lanterne… ♪'],
  berthe: ['Petits petits petits…', 'Ah, mes poulettes !', 'Bonsoir, mon petit !', 'Encore une plume dans ma soupe…'],
  gaspard: ['Le fer chante quand il est chaud !', 'Besoin d’un coup de marteau ?', 'Hmpf. Belle étincelle, celle-là.'],
  margot: ['Sauge, ortie… ou mandragore ?', 'Les herbes parlent, si on les écoute.', 'Bonsoir, jeune Errant.'],
  zephyrin: ['Ne marchez pas sur les champignons !', 'Hm… où ai-je mis ma bave de crapaud ?', 'Les étoiles murmurent…'],
  ysolde: ['La mer est si noire, ce soir…', 'Le vent du large porte des voix.'],
  aldric: ['Halte… ah, c’est vous.', 'Ces Ombres ne passeront pas.', 'Mes vieux os grincent…'],
  tobias: ['Chut… ça mord !', '*bâille*', 'La rivière brille drôlement…'],
  sentinel: ['…', 'Nul ne passe sans la lumière des étoiles.'],
  villager: ['Belle nuit !', 'Bonsoir, voyageur !', 'Vous avez vu le ciel ?', 'Brrr, il fait frais.', 'Encore ces lucioles…', 'On dit qu’un géant dort sous la colline…'],
  grik: ['Psst ! Bonnes affaires !', 'Grik a tout ! Presque tout.', 'Pas touche sans payer !', 'Hé hé hé…'],
  elara: ['La forêt veille.', 'Marchez sans bruit.', 'Les feux follets mentent.'],
  faelan: ['Les étoiles sont pâles, ce soir.', 'Hm. Un humain.'],
  nyssa: ['Vous entendez les étoiles ?', 'Bonsoir, voyageur !'],
  pikk: ['Hé hé ! Une pièce !', 'Pikk danse !', 'Attrape-moi !'],
  zogg: ['Grrr… bonjour.', 'Zogg surveille.', 'Pas de magie ici !'],
};
const TASTE = ['*slurp*… Mmh ! Pas assez salé.', '*slurp*… Un soupçon de bave de crapaud…', '*slurp*… Parfait ! Euh… presque.'];
export function bark(id, S) {
  const q = S.quests;
  if (S.boss === 'dead') {
    if (id === 'villager') return pick(['Le Colosse dort ! Vive l’Errant !', 'Le ciel s’est calmé, grâce à vous !', 'Belle nuit… enfin tranquille !']);
    if (id === 'lucien') return '♪ La ballade de l’Errant… ♪';
  }
  if (id === 'ysolde' && q.main3 && !q.main3.done && q.main3.step === 2) return 'Vite, au sommet du phare !';
  if (id === 'berthe' && q.hens && !q.hens.done) return 'Mes poules ! Vous les avez vues ?';
  return pick(BARKS[id] || BARKS.villager);
}
export const tasteLine = () => pick(TASTE);
