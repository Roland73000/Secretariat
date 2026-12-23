# Les demandes entrantes : Propulse (Com'2) et TimOps

Ouvert le 23/12/2026, à partir d'un message de Lilian (Com'2) du 22/12 et de
la réflexion de Roland : « intégrer le travail de Lilian en amont de TimOps,
ou voir si on prend le lead dessus ». **Décidé par
Roland le 23/12/2026** : TimOps tient la porte d'entrée, Propulse s'y branche
(voir `decisions.md`). Restent ouverts : la faisabilité avec Romain, l'accord
avec Com'2 et le branchement avec Citadelle.

## Ce que Lilian dit et demande

- Il a créé **Propulse** pour ses clients artisans : l'appli reçoit toutes
  leurs demandes de devis (site, Google Ads, Google Local Services) et leur
  montre ce que rapporte leur publicité.
- Retour fréquent de ses clients : « une appli de plus », et tout à recopier
  dans le logiciel de devis.
- Il dit avoir branché Propulse sur Interfast et Costructor : la demande y est
  créée toute seule (nom, téléphone, adresse, besoin).
- Il voudrait la même chose avec **Citadelle** : une API, ou un moyen d'y
  créer un client ou une demande. Il ne parle pas de TimOps.

## Deux sujets à ne pas mélanger

1. **Citadelle** (Option & Solution) : la demande de Lilian. Elle concerne
   les membres de BTP Performance qui sont aussi clients de Com'2.
2. **TimOps** (Ropsiago) : la question de Roland. Qui tient la porte d'entrée
   des demandes de l'artisan ?

## Ce qui est déjà décidé et qui cadre la réponse

- TimOps ne fait pas concurrence à Com'2 sur les sites et les réseaux
  sociaux, sauf si c'est vraiment gênant pour le secrétariat (21/11). Com'2
  est le partenaire des clients pour le site et le media buying (22/11).
- Toutes les demandes entrantes (appels, mails, formulaires, réseaux) sont
  traitées par le bras droit, dans notre système (tableau des
  fonctionnalités, étape 2).
- TimOps développe son propre CRM, indépendant de tout éditeur (26/11).

## La solution retenue : le lead sur la demande, pas sur la publicité

| | Propulse en amont, porte unique | TimOps refait tout, publicité comprise | **Proposé : une porte TimOps, Propulse branché dessus** |
| --- | --- | --- | --- |
| Clients couverts | seulement ceux de Com'2 | tous | tous |
| Dépendance | forte, à l'outil de Lilian | aucune | faible : Propulse est une source parmi d'autres |
| Relation avec Com'2 | bonne | concurrence frontale, contraire à la décision du 21/11 | bonne, chacun son métier |
| Travail pour Romain | faible | élevé | moyen, et la porte est à construire de toute façon |

**Le partage** :
- **Com'2 amène la demande** : site, publicité, mesure du retour.
- **TimOps s'en occupe dès qu'elle arrive** : rappel, tri, rendez-vous, devis,
  relance. L'artisan ne travaille que dans TimOps.
- **TimOps renvoie le résultat** à Propulse (demande traitée, devis signé,
  montant), avec un identifiant et sans autre donnée sur le client final.
  Lilian peut alors montrer ce que la publicité rapporte en euros signés.

**La même porte accepte les autres sources** : appel, mail, formulaire d'un
site fait par une autre agence, saisie à la main. Propulse est la première
source branchée, jamais une condition pour être client de TimOps.

## Les points à régler

- **La frontière** : si Propulse ajoute un jour la relance ou le suivi des
  devis, il marche sur TimOps. Solution : un accord de partenariat écrit, qui
  dit qui fait quoi, à qui sont les données (à l'artisan) et comment on sort.
- **Les intérêts croisés** : Option & Solution détient 20 % de Com'2, pas
  Romain. Tout accord entre Com'2 et Ropsiago doit être connu de Romain et à
  prix de marché (principe déjà prévu au pacte).
- **Le RGPD** : l'artisan donne l'instruction de transmettre, et les contrats
  encadrent Com'2 et TimOps. Rôles exacts à vérifier.
- **La technique** : savoir si Citadelle peut recevoir une demande de
  l'extérieur (Romain, Louis). Concevoir un seul format de demande, utilisable
  par Citadelle et par TimOps.

## À demander à Lilian

1. Combien de ses clients utilisent Citadelle ? Si c'est deux ou trois, le
   branchement avec Citadelle peut attendre.
2. Ce que Propulse envoie exactement, et s'il peut recevoir un résultat en
   retour.
3. Ce qu'il prévoit ensuite pour Propulse (relances, devis, appels ?).

## Vérification technique et RGPD (recherche web du 23/12/2026)

Rien n'a été testé : ce sont les documentations publiques.

- **Interfast** : [API](https://developers.inter-fast.fr) réservée au plan
  Business (prix non trouvé) ; elle permet de créer une demande et un client.
- **Costructor** : API dans la formule Premium
  ([60 € HT par mois](https://www.costructor.co/tarifs)) ou en option à 10 €
  par mois (l'aide en ligne semble dire sans frais : à vérifier) ; elle
  permet de créer un contact et une opportunité
  ([documentation](https://costructor.readme.io/reference/introduction)).
- **Formulaires Google Ads** : Google envoie chaque prospect directement à
  l'adresse de notre choix
  ([webhook](https://support.google.com/google-ads/answer/16729613?hl=fr)).
- **Google Local Services** : disponible en France, selon le métier et la
  zone ; un relevé de septembre 2026 n'y trouve ni serruriers ni peintres.
  Prospects lisibles par l'API Google Ads, sans envoi automatique vu, avec
  l'accès au compte de l'artisan.
- **Appels venus de la publicité** : le numéro de l'appelant ne serait pas
  fourni par l'API (source : un forum, mai 2025). Déduction : prévoir un
  numéro de téléphone à nous pour capter les appels.
- **RGPD** (principes [CNIL](https://www.cnil.fr/fr/rgpd-comment-bien-identifier-son-role) ;
  application à notre cas déduite, à faire valider par un juriste) :
  l'artisan est responsable du traitement, Com'2 et TimOps sont chacun son
  sous-traitant, avec chacun un contrat (article 28) et une instruction écrite
  de l'artisan pour la transmission. Réutiliser les demandes pour son propre
  compte exige son autorisation écrite ; cela vaut aussi pour le montant signé
  renvoyé à Propulse.

**Conséquences** : TimOps peut capter les demandes sans Propulse, ce qui
conforte la proposition. **Un seul outil écrit dans le logiciel de
l'artisan** : si TimOps y crée les demandes, le branchement direct de Propulse
est coupé pour ce client, sinon tout arrive en double.
