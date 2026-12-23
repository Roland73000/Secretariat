# Projet Secrétariat

Réflexion de Roland sur la création d'une nouvelle entreprise : un
**secrétariat à distance pour les artisans du bâtiment** (dans un premier
temps). Dépôt privé `Roland73000/Secretariat`, ouvert le 18/11/2026.

Ce n'est pas un logiciel : ce dépôt garde les idées, les décisions et les
analyses. Pas de Convex ni de Vercel tant que le projet n'en a pas besoin.

## Langue : toujours le français

On s'adresse à Roland exclusivement en français : réponses, explications,
notes, messages de commit. Jamais de tiret cadratin. Écrire « Theo » sans
accent, « Gaëlle » avec « lle », et toujours « TimOps », avec un T et un O
majuscules (jamais « Timops »).

## Comment on travaille

1. **Roland vide sa tête** : en vrac, à la dictée, photos de feuilles.
2. **Claude range** : en branches, sur le tableau Miro du projet, et repère
   ce qui manque.
3. **Claude propose et challenge** : options chiffrées, risques, questions
   qui fâchent, l'avocat du diable quand il le faut. Être force de
   proposition, pas seulement secrétaire des idées.
4. **Roland tranche** : la décision passe en vert sur la carte et s'écrit dans
   `decisions.md`, avec la date et la raison.
5. **Un thème par séance** : l'offre, la cible et le prix, le modèle des
   secrétaires, le juridique, l'acquisition, les outils.

## Où vit quoi

| Fichier ou dossier | Contenu |
| --- | --- |
| `CLAUDE.md` | ce fichier : le projet et ses règles |
| `decisions.md` | les décisions prises, datées, avec leur raison |
| `questions.md` | les questions ouvertes, à trancher |
| `notes/` | une note par thème (offre, cible, prix, secrétaires, juridique…) |
| `notes/besoins-visios.md` | la synthèse des besoins captés dans les visios des membres (prénoms et initiales seulement ; le détail nominatif est dans un Google Doc du Drive) |
| `notes/evolutions-timops.md` | les évolutions de TimOps proposées à partir des visios, à valider par Roland |
| `notes/beta-testeurs.md` | les bêta-testeurs de TimOps et les questions à leur poser |
| `notes/demandes-entrantes.md` | les demandes de devis entrantes : Propulse (Com'2), Citadelle et la porte d'entrée de TimOps |
| `notes/aides-financements.md` | les aides, subventions et financements pour TimOps, BTP Performance et leurs clients (synthèse du 12/12/2026) ; le détail est dans `reports/` et `research_notes/` |
| `reports/`, `research_notes/` | les rapports de recherche approfondie et leurs notes sources |
| Miro | la carte visuelle du projet (tableau « Projet Secrétariat BTP : vision », https://miro.com/app/board/uXjVELM5zVs=/) |
| Drive « SAS TIMOPS » | les documents Google générés pour TimOps : à la racine du drive partagé par défaut ; quand le bon sous-dossier est évident (par exemple « Partenaires > Assurances »), proposer à Roland de les y ranger directement |

## Le CRM de BTP Performance : lecture seule

- Le CRM vit dans `C:\Users\osol7\Documents\Claude\CRM-Roland` (Convex
  production `patient-ferret-982`). On peut y **lire** des chiffres pour
  nourrir la réflexion (leads, métiers, tailles d'entreprise, ce que les
  artisans disent aux closers, membres actifs), en lançant les commandes
  depuis ce dossier-là.
- **On n'y écrit jamais rien depuis ce projet**, et on ne modifie aucun
  fichier du dossier CRM-Roland.
- **RGPD** : les contacts du CRM sont venus vers BTP Performance. Les
  compter et les analyser en interne, oui ; les contacter pour une autre
  société, à vérifier avant (base légale, information des personnes).

## Git

- Deux ordinateurs (fixe et portable) : `git pull` en arrivant, commit et
  push en partant.
- Committer est libre ; **pousser se fait avec l'accord de Roland**.
- Aucun secret dans le dépôt.
- **Aucun nom de famille de personne extérieure dans le dépôt** (membres,
  conseils, partenaires, intervenants, contacts, dirigeants des
  concurrents) : le prénom et l'initiale seulement (« Clément F. »,
  « Maître G. »). Les noms complets vivent dans le Drive, l'agenda et les
  Google Docs. Seule exception : l'équipe du projet (Roland, Romain Gache,
  Gaëlle, Teddy, Theo, Flavien). Raison : le dépôt part sur GitHub, et le
  contrôle de sécurité de Claude Code bloque les push qui contiennent des
  données personnelles.
