# La création de TimOps : parts, holdings, SAS ou SARL

Note de travail du 26/11/2026, après la visio Roland et Romain. Elle explique
le raisonnement, pas seulement les réponses. **Ce n'est pas l'avis d'un
avocat** : chaque point marqué « à faire valider » passe par le service
juridique de Dougs (rendez-vous de la semaine prochaine) ou par un
fiscaliste, avant de signer les statuts.

Le schéma discuté :
- Roland : 70 %, via Option & Solution, qui devient holding (chemin D, retenu le 03/12/2026) ;
- Romain : 30 %, via sa holding bulgare ;
- **Confirmé le 01/12/2026 : 70 % et 30 %.** (Le 26/11, Romain parlait encore de 24 % ou moins.)

---

## 1. La règle des 25 % : elle existe, mais elle ne joue qu'à la revente

### Ce que Romain a trouvé

Il y a bien un seuil de 25 %, et il est réel. Mais il ne touche **ni la
détention, ni les dividendes** : il touche **la plus-value, le jour où la
holding de Romain revend ses parts de TimOps**.

Deux textes se combinent :

1. **L'article 244 bis B du CGI** : quand un non-résident (personne ou
   société) vend des titres d'une société française, la France taxe la
   plus-value si ses droits dans les bénéfices ont dépassé **25 %** à un
   moment quelconque des cinq dernières années.
2. **La convention fiscale France-Bulgarie de 1987** : en principe, une
   plus-value est taxée dans le pays de celui qui vend (la Bulgarie). Mais
   le protocole de la convention (paragraphe 5) laisse la France taxer les
   gains sur une **« participation substantielle »**, avec un seuil de
   25 %. Le rapport du Sénat de 1987 sur la convention le dit
   explicitement.

Donc :

| Part de la holding de Romain | Si elle revend un jour ses parts de TimOps |
| --- | --- |
| 25 % ou moins | La France ne taxe pas. La Bulgarie taxe la plus-value à l'impôt sur les sociétés bulgare (10 %). |
| Plus de 25 % | La France peut taxer la plus-value en France. Une société de l'Union européenne peut obtenir une restitution pour être traitée comme une société française (qui ne paierait l'IS que sur 12 % de la plus-value, soit environ 3 %). Mais il faut d'abord payer, puis réclamer. |

**Pourquoi ça compte peu au départ** : ce seuil ne coûte rien tant que
personne ne revend. Il ne gêne ni la création, ni les dividendes, ni la
vie de la société. Il pèse le jour d'une revente, si TimOps vaut cher.

**Attention à un piège** : le seuil porte sur les **droits dans les
bénéfices**, pas seulement sur le capital. Des actions de préférence qui
donneraient à Romain plus de 25 % des dividendes avec 24 % du capital le
feraient passer au-dessus.

### Les autres seuils autour de Romain (aucun ne pénalise les 25 %)

| Seuil | Ce qu'il change |
| --- | --- |
| **5 %** | Régime mère-fille pour une holding française ; possibilité de restitution de retenue pour une société européenne. |
| **10 %** pendant deux ans | **Dividendes versés à la holding bulgare sans retenue à la source française** (article 119 ter du CGI, directive mère-filiale). En dessous, retenue de 25 %. Donc Romain a intérêt à détenir **au moins 10 %**. |
| **Plus de 25 %** | Romain devient « bénéficiaire effectif » déclaré au registre (RBE), et la banque (Revolut) lui demandera ses justificatifs. Simple formalité. |
| **25 %** | Définition européenne des PME : au-delà, la holding de Romain n'est plus « indépendante » de TimOps pour certaines aides (Bpifrance, subventions). Effet négligeable si sa holding est petite. |
| **Plus d'un tiers** | En SARL, minorité de blocage sur les modifications des statuts. À 30 %, Romain ne l'a pas. En SAS, c'est ce que disent les statuts. |

### Les dividendes de TimOps vers la Bulgarie

- **France** : 0 % de retenue si la holding de Romain détient au moins
  10 % depuis deux ans (ou s'engage à les garder deux ans), est soumise à
  l'IS en Bulgarie, et est le **bénéficiaire effectif** des dividendes.
- **La clause anti-abus** (3 de l'article 119 ter) : l'exonération tombe si
  le montage n'est « pas authentique », c'est-à-dire mis en place surtout
  pour l'avantage fiscal, sans réalité économique. Une holding qui ne fait
  que recevoir et reverser, sans aucune substance, est l'exemple type de
  ce que l'administration conteste. La holding de Romain détient plusieurs
  sociétés et a une raison d'être : c'est un bon point, à documenter.
- **Bulgarie** : les dividendes reçus d'une société de l'Union européenne
  ne sont pas imposés à l'IS bulgare.
- **Puis Romain** : quand sa holding lui verse des dividendes, la Bulgarie
  retient 5 %. La suite dépend de **son pays de résidence fiscale**.

### Romain est résident fiscal bulgare (précisé par Roland le 26/11)

C'est la bonne configuration : le schéma est cohérent. Romain vit sous le
régime bulgare et sa holding est bulgare. Conséquences :

- **L'article 123 bis du CGI ne s'applique pas** : il ne vise que les
  personnes domiciliées en France. La Bulgarie a beau être un pays à
  fiscalité « privilégiée » au sens français (IS à 10 %), ce n'est pas un
  problème pour un résident bulgare.
- **La holding est dirigée par un résident bulgare** : son siège de
  direction effective est en Bulgarie, ce qui renforce son caractère
  « authentique » face à la clause anti-abus de l'article 119 ter.
- **Le circuit d'un dividende** :

| Étape | Impôt |
| --- | --- |
| TimOps fait un bénéfice | IS français : 15 % jusqu'à 42 500 €, 25 % au-delà |
| TimOps verse un dividende à la holding de Romain | 0 % de retenue française (au moins 10 %, deux ans) |
| La holding le reçoit | 0 % en Bulgarie (dividende d'une société de l'Union européenne) |
| La holding le verse à Romain | 5 % d'impôt bulgare, libératoire |

Pour comparer : Roland, résident français, paiera 31,4 % sur ses
dividendes s'il les touche en direct.

**Trois précautions, pour que ça tienne en cas de contrôle :**

1. **Les papiers d'identité ne font pas la résidence fiscale.** Ce qui
   compte : où Romain a son foyer, où il passe le plus de temps, où il a
   son activité et ses intérêts économiques. Il lui faut un **certificat de
   résidence fiscale bulgare** chaque année : c'est la pièce que TimOps
   et la banque demanderont pour verser les dividendes sans retenue.
2. **Bali** : de mi-février à juillet, c'est près de six mois. Au-delà de
   183 jours sur douze mois, l'Indonésie peut considérer Romain comme son
   résident fiscal. À surveiller avec son conseil bulgare.
3. **Les séjours en France** (fin d'année, janvier) : pas de problème tant
   qu'ils restent des séjours. Mais les décisions de la holding bulgare
   doivent être prises et signées hors de France, et Romain ne doit pas
   avoir son foyer en France.

### Ce qu'il en ressort pour les parts

- Romain étant résident bulgare, entre 24 % et 30 %, **la seule différence
  fiscale pour lui est la taxation d'une éventuelle revente**. Les dividendes, eux, sont traités de
  la même façon à 24 % ou à 30 %.
- Si Romain veut 30 % de la valeur sans passer 25 % des droits : ce n'est
  pas possible avec de simples parts. La solution simple est **24 %**, ou
  25 % pile (le texte français dit « plus de 25 % » ; le seuil exact du
  protocole est à vérifier).
- **C'est à Romain de choisir**, avec son conseil fiscal bulgare : 24 % si
  une revente est probable et qu'il veut rester en Bulgarie pour la
  plus-value ; 30 % s'il préfère la part plus grande et accepte la
  procédure française à la revente.

---

## 2. Roland : créer une holding, et pourquoi

### Les faits (donnés par Roland le 26/11)

- Roland a **50 ans**.
- Il détient **100 % d'Option & Solution**, une SARL dont il est l'associé
  unique (une EURL) et le gérant.
- Option & Solution est **à l'impôt sur les sociétés**.
- Il s'y verse une **rémunération de gérant** et ne prend **pas de
  dividendes** : le reste reste dans la société.
- La **trésorerie est aujourd'hui faible** : Option & Solution vient
  d'acheter l'**usufruit des bureaux**. La **nue-propriété** est détenue par
  une **SCI familiale** (Roland, sa femme, ses enfants, et Option & Solution
  pour une part en pleine propriété).
- **Option & Solution** (et non Roland en direct) détient **20 %** de
  l'Agence Com'2, la société de Lilian : 250 parts sur 1 250 (statuts et
  pacte d'associés vérifiés dans le Drive le 28/11/2026). Le pacte
  permet à Lilian de racheter ces 20 % à tout moment, au prix d'expert à
  défaut d'accord (article 11), et Option & Solution doit les lui vendre, s'il le demande,
  quand Option & Solution cesse d'être contrôlée par Roland (article 12).
- Il a l'intention de **vendre ou de transmettre un jour toutes les
  sociétés qu'il détient** : Option & Solution (avec sa part dans Com'2)
  et TimOps.
- Pour TimOps, il ne sait pas encore s'il voudra réinvestir l'argent ou en
  vivre, et il n'a pas besoin d'un salaire de TimOps pour vivre.

### Ma recommandation : oui, une holding

La holding répond à trois besoins. Depuis que l'on sait que la trésorerie
est faible (26/11), le premier pèse moins aujourd'hui : **la holding se
justifie surtout par la vente et la transmission de toutes les sociétés**.
Elle reste recommandée, mais elle n'est plus urgente.

**1. Faire travailler les bénéfices futurs d'Option & Solution.** La
trésorerie est partie dans l'usufruit des bureaux, mais les bénéfices
suivants s'accumuleront à nouveau. Sortis en dividendes à son nom, Roland paie
31,4 % d'impôt, et en plus des cotisations sociales de gérant majoritaire
sur la part qui dépasse 10 % du capital (environ 45 % sur cette part).
Avec une holding, Option & Solution verse ses dividendes à la holding :
- seuls 5 % sont imposés (régime mère-fille), soit environ **1,25 %** ;
- les cotisations sociales des dividendes de gérant visent les dividendes
  touchés par le gérant lui-même et sa famille, pas ceux d'une holding
  (point à faire confirmer par Dougs) ;
- la holding peut alors **financer TimOps** (son capital, une avance en
  compte courant), acheter de l'immobilier ou entrer dans d'autres
  sociétés, sans que l'argent passe par l'impôt personnel.

**2. Préparer la vente.** Une société qui a beaucoup de trésorerie se vend
mal : l'acheteur ne veut pas payer cette trésorerie au prix fort. Avec une
holding, on fait remonter la trésorerie avant la vente, et c'est la
holding qui vend Option & Solution : la plus-value n'est imposée que sur
12 %, soit environ **3 %**, au lieu de 31,4 % pour une vente à son nom.
L'argent reste dans la holding, prêt à être réinvesti.

**3. Préparer la transmission.** À 50 ans, c'est le bon moment pour
organiser une transmission qui se fera dans dix ou vingt ans :
- le **pacte Dutreil** réduit de 75 % la valeur taxable des titres
  d'entreprise transmis (donation ou succession), si les héritiers
  s'engagent à les garder. Il fonctionne avec une **holding animatrice** :
  une holding qui pilote vraiment ses filiales (décisions, services
  rendus), pas une simple boîte à titres ;
- donner des titres de la holding, c'est transmettre d'un coup Option &
  Solution (avec sa part dans Com'2) et TimOps ;
- une donation avant une vente efface la plus-value accumulée jusque-là.

### Comment la monter

1. **Créer la holding** (une SAS ou une SARL au nom de Roland, à l'impôt
   sur les sociétés), avec Dougs.
2. **Apporter les 100 % d'Option & Solution** à la holding JOM FHM ;
   sa part de 20 % dans Com'2 suit, sans agrément à demander à Lilian.
   Point à vérifier : la clause de changement de contrôle du pacte de
   Com'2 (article 12) ne devrait pas jouer, puisque Roland reste le
   contrôleur final, mais une transmission aux enfants pourrait la
   déclencher. La plus-value de ces titres n'est pas taxée au moment de
   l'apport : elle est **mise en report** (article 150-0 B ter du CGI),
   parce que Roland contrôle la holding. Le report devient une imposition
   si la holding revend les titres apportés dans les trois ans, sauf si
   elle réinvestit une large part du prix dans une activité économique
   (règle revue par la loi de finances 2026, à faire chiffrer au moment
   voulu). Il faut une **évaluation des titres** et, en général, un
   **commissaire aux apports**.
3. **La holding souscrit les 70 % de TimOps** dès la création. Si la
   holding n'est pas prête à temps, Roland souscrit TimOps à son nom et
   apporte ses parts plus tard : tant que TimOps vaut son capital, ça ne
   coûte presque rien.
4. **La holding devient présidente de TimOps** (et peut le devenir
   d'autres sociétés), ce qui renforce son caractère « animateur ».

**Option & Solution est à l'IS** (confirmé par Roland) : le régime
mère-fille s'applique, le montage tient.

**Le calendrier.** Puisque la trésorerie est faible, rien n'oblige à
créer la holding avant TimOps. Deux délais comptent en revanche :
- **au moins trois ans avant une vente** : si la holding revend dans les
  trois ans des titres qu'on lui a apportés, elle doit réinvestir une
  large part du prix, sinon l'impôt reporté tombe ;
- **plusieurs années avant une transmission** : le pacte Dutreil demande
  des engagements de conservation, et le caractère « animateur » de la
  holding se prouve sur la durée.

Le bon ordre : TimOps se crée sans attendre. La holding la détient dès le
départ si elle est prête, sinon Roland souscrit à son nom et apporte ses
parts plus tard, quand TimOps vaut encore à peu près son capital.

**Une option écartée : faire détenir TimOps par Option & Solution.**
Option & Solution est déjà à l'IS et pourrait jouer ce rôle. Mais une
société d'exploitation qui détient une autre activité se vend mal :
l'acheteur d'Option & Solution ne veut pas forcément de TimOps, et
inversement. La holding garde chaque société vendable seule.

**L'immobilier d'Option & Solution.** L'apport des titres d'Option &
Solution à la holding ne change pas le démembrement : Option & Solution
garde l'usufruit des bureaux, la SCI garde la nue-propriété. Trois points
à faire vérifier par le conseil qui a monté l'opération et par Dougs :
- l'**évaluation** d'Option & Solution pour l'apport doit compter
  l'usufruit, qui perd de la valeur chaque année jusqu'à son terme ;
- la **convention de démembrement** ne doit pas prévoir de conséquence en
  cas de changement d'associé d'Option & Solution ;
- pour le **pacte Dutreil**, les bureaux servent à l'activité, donc ils
  comptent comme un actif professionnel. Ce serait différent s'ils étaient
  loués à d'autres.

**Le coût :** la création (quelques centaines d'euros), l'évaluation et le
commissaire aux apports (souvent de l'ordre de 1 500 à 3 000 €), puis la
comptabilité de la holding chaque année (de l'ordre de 1 000 à 2 000 €).
Face à la vente ou à la transmission de trois sociétés, c'est faible.

### La rémunération de Roland : à garder chez Option & Solution

Roland peut cumuler deux rémunérations (Option & Solution et TimOps), mais
**ce n'est pas intéressant** :
- chez Option & Solution, gérant majoritaire, il est **travailleur non
  salarié** : environ 45 % de cotisations sur sa rémunération ;
- chez TimOps (SAS), président, il serait **assimilé salarié** : de
  l'ordre de 75 à 80 % de charges sur le net. Chaque euro de rémunération
  coûte bien plus cher chez TimOps ;
- baisser sa rémunération chez Option & Solution pour en prendre chez
  TimOps ferait donc **payer plus de charges pour le même revenu**.

La bonne répartition :
- **la rémunération dont Roland a besoin pour vivre** : chez Option &
  Solution, comme aujourd'hui ;
- **les bénéfices de TimOps** : en dividendes vers la holding (1,25 %),
  pour réinvestir. Si un jour Roland veut en vivre, la holding lui verse un
  dividende (31,4 %) au moment où il en a besoin, sans cotisations
  sociales. La décision « réinvestir ou en vivre » n'a donc **pas besoin
  d'être prise maintenant** : la holding garde les deux portes ouvertes ;
- **Roland ne se paie pas chez TimOps**, et en SAS un président non payé
  ne coûte rien.

### Le taux réduit d'IS de TimOps reste acquis avec les deux holdings

TimOps paiera 15 % sur ses 42 500 premiers euros de bénéfice si son capital
est détenu à 75 % au moins par des personnes physiques, **ou par des
sociétés elles-mêmes détenues directement à 75 % par des personnes
physiques** et réalisant moins de 10 M€ de chiffre d'affaires. Le BOFiP
admet ces sociétés **« quels que soient leur forme, leur régime fiscal ou
leur nationalité »** : la holding bulgare de Romain compte donc aussi. Une
seule limite : un seul niveau de société entre TimOps et les personnes.
La holding de Roland (détenue à 100 % par lui) et celle de Romain sont
dans les clous.

### Un point à corriger : les frais de la holding de Roland payés par TimOps

Romain a suggéré que TimOps paie la création de la holding de Roland.
**Ce n'est pas possible** : TimOps paierait une dépense qui ne la concerne
pas, au profit d'un associé. C'est un **abus de biens sociaux**, un délit
pour le dirigeant. La holding paie ses propres frais, avec un apport ou un
prêt de Roland.

---

## 3. SAS ou SARL : la SAS, pour quatre raisons

| | SAS | SARL |
| --- | --- | --- |
| Statut social du dirigeant | Président **assimilé salarié** : charges plus lourdes sur un salaire, mais **zéro charge s'il n'y a pas de salaire** | Gérant majoritaire (Roland à 70 %) **travailleur non salarié** : charges plus légères, mais **cotisations minimales même sans rémunération** |
| Dividendes du dirigeant | Prélèvement forfaitaire seul (31,4 %) | Au-delà de 10 % du capital, des primes et du compte courant, soumis aux **cotisations sociales de TNS** (environ 45 %) |
| Règles entre associés | **Libres** : agrément, préemption, inaliénabilité, exclusion, sortie d'un associé, cession forcée, tout s'écrit dans les statuts | **Fixées par la loi** : agrément à la moitié des parts, modification des statuts aux deux tiers, minorité de blocage à plus d'un tiers |
| Faire entrer quelqu'un plus tard | Facile : actions, actions de préférence, **BSPCE** (bons de parts pour les salariés comme Gaëlle) | Plus lourd, pas de BSPCE |
| Président | Peut être une personne ou une société (la holding de Roland) | Le gérant est forcément une personne |

**Pourquoi la SAS ici :**

1. **Roland ne se paie pas chez TimOps** : il est rémunéré par Option &
   Solution, où son statut social est le moins cher (voir partie 2). En SAS,
   un président non payé ne coûte rien. En SARL, il paierait des
   cotisations minimales de TNS pour rien. Et la présidence peut être
   confiée à sa holding.
2. **Un associé étranger via une holding** : la SAS permet d'écrire
   précisément ce qui se passe si Romain veut sortir, si sa holding change
   de mains, ou si l'un des deux part (clauses de sortie, de changement de
   contrôle, de préemption).
3. **Faire entrer d'autres personnes** : Gaëlle, un futur associé
   opérationnel, un investisseur. Les BSPCE n'existent qu'en SAS (et SA).
4. **Les dividendes** : en SAS, ils ne supportent jamais de cotisations
   sociales.

**Le seul cas où la SARL gagnerait** : si Roland devait se verser un vrai
salaire chez TimOps. Ce n'est pas le projet.

### Le réglage qui compte : les majorités dans les statuts

À 70/30, c'est le chiffre écrit dans les statuts qui décide qui a la
main :
- **décisions importantes aux deux tiers** : Roland décide seul ;
- **aux trois quarts** : Romain peut bloquer.

**Choix de Roland (26/11) : les deux tiers**, pour ne jamais être bloqué.
Avec 70 % (ou 75 %), Roland décide seul les modifications des statuts,
l'augmentation de capital, l'entrée d'un associé, la nomination du
président. Deux limites à connaître :
- la loi impose **l'unanimité** pour quelques décisions en SAS (par
  exemple ajouter une clause d'inaliénabilité, ou augmenter les
  engagements d'un associé) : Romain doit donc les accepter ;
- il faut garder **au moins 66,7 %** : si Roland descend un jour sous les
  deux tiers (entrée d'un nouvel associé), il perd ce pouvoir.

Ce choix s'écrit dans les statuts, et Romain doit le connaître avant de
signer : c'est la contrepartie de sa minorité.

---

## 4. Le pacte d'associés : ce qu'il doit contenir

En SAS, une grande partie peut aller dans les statuts. Le pacte reste utile
pour ce qui doit rester confidentiel :
- la répartition et le rôle de chacun (Romain sur la technique, Roland sur
  l'image et le commercial) ;
- la propriété du code et de la technologie : **tout ce que Romain
  développe pour TimOps appartient à TimOps** (cession de droits d'auteur
  écrite, indispensable pour un logiciel) ;
- la non-concurrence et l'exclusivité sur le BTP ;
- la sortie : départ, décès, changement de contrôle de la holding de
  Romain, mésentente (clause de rachat, prix de sortie selon que le départ
  est voulu ou subi) ;
- la politique de dividendes (bootstrap : réinvestir d'abord) ;
- les comptes courants et qui avance quoi au démarrage.

Liste complétée le 07/12/2026, avant le rendez-vous de création avec Dougs
(dix thèmes) :
1. **Rôles et engagements** : ce que chacun apporte (Romain : le
   développement et la maintenance de l'appli ; Roland : le commercial, les
   clients de BTP Performance), le temps consacré.
2. **Propriété intellectuelle** : cession écrite à TimOps de tout le code
   développé par Romain ou sa holding, la marque au nom de TimOps.
3. **Gouvernance** : Option & Solution présidente ; une liste courte de
   décisions qui demandent l'accord de Romain (emprunt important, vente
   d'un actif, entrée d'un associé) ; son droit d'information.
4. **Argent** : politique de dividendes (réinvestir d'abord, puis une règle
   de distribution, puisque Romain n'est payé qu'en dividendes), comptes
   courants, besoins de financement futurs.
5. **Conflits d'intérêts entre sociétés** : les conventions avec Option &
   Solution, BTP Performance et Citadelle (mise à disposition de Gaëlle et
   Flavien, licence) à prix de marché, connues des deux associés.
6. **Transfert des actions** : inaliénabilité de 3 à 5 ans, préemption,
   agrément, sortie conjointe pour Romain, sortie forcée pour Roland en cas
   d'offre sur 100 % (seuil de déclenchement à fixer à 70 %).
7. **Départ d'un associé** : bon ou mauvais départ (good / bad leaver),
   prix de rachat, méthode de valorisation fixée d'avance.
8. **Changement de contrôle** : si la holding bulgare de Romain (ou Option &
   Solution) change de mains, TimOps peut racheter les actions.
9. **Non-concurrence, non-sollicitation, confidentialité** : durée, secteur
   (BTP), territoire.
10. **Imprévus** : décès, incapacité, blocage (médiation, puis clause de
    rachat), langue (français, traduction pour Romain), loi française.

Le pacte d'associés n'est pas toujours dans l'offre de création de Dougs :
à demander au rendez-vous. Sinon, l'avocate de Roland qui fait le dépôt de
marque peut le rédiger.

---

## 5. Les questions : réponses et ce qui reste

**Réponses de Roland (26/11)** : 100 % d'Option & Solution (EURL), une
rémunération de gérant et pas de dividendes, la trésorerie reste dans la
société ; 20 % chez Lilian (détenus par Option & Solution, vérifié le
28/11) ; vente ou transmission envisagée ; 50 ans ; pas
besoin d'un salaire chez TimOps ; grandes décisions aux deux tiers, pour
ne jamais être bloqué.

**Réponses de Roland (26/11, suite)** : Option & Solution est à l'IS ; sa
trésorerie est faible, elle vient d'acheter l'usufruit des bureaux (SCI
familiale en nue-propriété) ; la vente ou la transmission visera un jour
toutes ses sociétés.

**Reste pour Roland**
1. Quand créer la holding : avant l'immatriculation de TimOps, ou plus
   tard ? À trancher après le chiffrage de Dougs.
2. Qui a monté le démembrement des bureaux (notaire, avocat) ? Il faudra
   lui faire valider l'apport.
3. L'usufruit des bureaux est-il temporaire, et pour combien d'années ?

**Pour Romain**
4. A-t-il un certificat de résidence fiscale bulgare, et a-t-il vérifié la
   règle des 183 jours pour Bali ?
5. Sa holding bulgare a-t-elle une substance (adresse, comptes, décisions
   prises en Bulgarie, autres participations) ?
6. ~~Préfère-t-il 24 % (plus-value taxée en Bulgarie) ou 30 % (procédure
   française à la revente) ?~~ Réglé le 01/12/2026 : 30 %.

**Pour les deux**
7. Quel capital de départ, et qui avance les premiers frais ? En capital
   ou en compte courant ? Proposition de Roland (28/11) : 1 000 € de
   capital (700 / 300), les besoins de lancement en compte courant (voir
   `sujets-romain.md`).
8. Romain apporte-t-il le développement contre ses parts, ou est-il payé
   pour ? Ça change le pacte et la propriété du code.

---

## 6. À faire valider au rendez-vous juridique de Dougs

- SAS, avec les majorités et clauses voulues ;
- la holding bulgare comme associée : documents demandés (statuts,
  extrait du registre bulgare traduit, bénéficiaires effectifs) ;
- l'engagement de conservation de deux ans pour l'exonération des
  dividendes (article 119 ter) ;
- **le nouveau dispositif du 1er janvier 2026** (II de l'article 119 bis A
  du CGI) : pour certains pays, la retenue est prélevée d'abord puis
  remboursée. Vérifier qu'il ne s'applique pas aux dividendes versés à une
  société mère européenne exonérée par l'article 119 ter ;
- le seuil exact de « participation substantielle » dans le protocole de
  la convention France-Bulgarie (25 % ou plus, ou plus de 25 %) ;
- le pacte d'associés : inclus ou non ;
- la holding de Roland : création, apport des titres, commissaire aux
  apports, évaluation d'Option & Solution avec l'usufruit des bureaux ;
- les dividendes d'Option & Solution versés à la holding : pas de
  cotisations sociales de gérant.

Mise à jour du 04/12/2026, chemin D et parts confirmées : il n'y a plus
de holding à créer ni d'apport (les deux derniers points tombent). À
ajouter : Option & Solution associée à 70 % et présidente ; Romain
payé seulement en dividendes (question 27 bis de
`questions-expert-comptable.md`).

### La lettre de mission de Dougs (reçue le 04/12/2026)

Elle ne couvre que la **création** de TimOps, en deux étapes payées
avant chacune :
1. **le rendez-vous préalable et le choix du statut : 80 € HT**. Le droit
   de rétractation s'arrête dès que le rendez-vous commence ;
2. **les formalités : à partir de 378,33 € HT**, frais de greffe et
   d'annonce légale compris. Des honoraires de plus sont possibles sur
   devis pour des « actes complémentaires ». Le droit de rétractation
   s'arrête dès que le projet de statuts est mis à disposition.

Ce qu'elle ne couvre pas : la tenue de la comptabilité (une autre
mission, plus tard), probablement le pacte d'associés, et le changement
d'objet social d'Option & Solution (une formalité d'Option & Solution,
à faire de son côté).

Points d'attention :
- **Dougs n'est responsable de rien de ce qu'on saisit mal** dans ses
  paramètres : capital, répartition 700 € et 300 €, présidence, objet
  social, adresse du siège sont à saisir avec soin ;
- **pièces demandées** : identités, Kbis et statuts des sociétés
  associées. Pour Option & Solution, les statuts à jour avec la prise de
  participations ; pour la holding de Romain, l'extrait du registre
  bulgare traduit ;
- **demander un prix ferme pour l'étape 2** avant de la lancer : deux
  sociétés associées, dont une étrangère, peuvent être vues comme un cas
  particulier ;
- **ne lancer l'étape 2 qu'après l'avis de Manu sur le chemin D**, puisque
  la rétractation tombe dès que les statuts sont proposés.

---

## 7. Le projet de statuts de Dougs (reçu le 10/12/2026)

**Mise à jour du 11/12 : ne pas valider ce projet.** La société change de
nom (section 9) ; les corrections ci-dessous partent avec le nouveau nom.

Dougs a envoyé le 10/12 le projet de statuts (31 pages), la liste des
souscripteurs et l'autorisation de domiciliation. Tâche Dougs : valider
le projet **avant le 14/12/2026**. Les ajustements des points essentiels
sont gratuits ; des clauses sur mesure sont facturées en plus.

### Ce qui est bon

- SAS, siège au 395 rue de la Bataillarde (domiciliation chez Option &
  Solution), premier exercice jusqu'au 30/06/2028, puis du 1er juillet au
  30 juin.
- Option & Solution présidente, durée illimitée, révocable à la majorité
  simple : Roland garde la main.
- Modifications des statuts aux deux tiers : Roland décide seul à 70 %,
  comme choisi le 26/11. Unanimité seulement pour toucher aux clauses
  d'agrément, de préemption et d'inaliénabilité (imposé par la loi).
- Agrément de tout nouvel associé à la majorité simple ; préemption ; le
  changement de contrôle d'une société associée vaut cession et doit être
  agréé, avec rachat forcé en cas de refus. C'est le thème 8 du pacte,
  déjà dans les statuts.
- Exclusion d'un associé aux deux tiers (changement de contrôle, violation
  du pacte, comportement nuisible), prix fixé par un expert. Très
  protecteur pour Roland ; Romain peut le trouver dur, à lui expliquer.
- Tentative amiable avant tout procès.

### Ce qu'il faut faire corriger avant le 14/12

1. **ATS Capital LTD « au capital de 0,00 € »** : faux. Mettre le capital
   réel de la holding bulgare (à demander à Romain ; la Bulgarie est
   passée à l'euro le 01/01/2026), et la bonne mention du registre : « immatriculée au registre du
   commerce bulgare sous le numéro 208884364 », pas « RCS ». La ligne
   actuelle est en plus mal formée (« sous le numéro Numéro
   d'immatriculation »).
2. **Le capital : 1 500 € en 150 actions de 10 €** (105 pour Option &
   Solution, 45 pour ATS). Le 70/30 est juste, mais une action vaut
   0,67 % : impossible de céder 1 % ou d'attribuer de petites parts à un
   futur associé ou salarié. Vérifier que 1 500 € est bien le capital voulu
   (Roland proposait 1 000 € le 28/11), et demander **1 500 actions de
   1 €** (1 050 et 450) : même capital, découpage fin, aucun coût.
   **Écarté le 15/12/2026 par Roland** : le capital reste en 150 actions de
   10 €, comme voulu dès le départ.
3. **L'objet social** : retirer « le recouvrement amiable de créances ».
   C'est une activité réglementée (assurance, compte de cantonnement,
   déclaration au procureur dès qu'on encaisse pour un client). Écrire
   plutôt « la relance des factures et le suivi administratif des
   paiements pour le compte des clients », qui couvre E35 sans encaisser.
   Préciser aussi « la programmation de logiciels » en « la conception et
   l'exploitation d'outils de gestion pour les entreprises du bâtiment » :
   ça éloigne TimOps de la SARL TIMOPS de La Réunion (édition de
   logiciels) et ça colle à la classe 42 restreinte.
4. **Le directeur général (ATS Capital LTD)** a, vis-à-vis des tiers, les
   mêmes pouvoirs que le président : il peut signer seul un contrat, un
   emprunt, une embauche au nom de TimOps. Ajouter dans les statuts (ou au
   minimum dans le pacte) une liste de décisions qui demandent l'accord
   préalable du président : emprunt, embauche, contrat au-delà d'un
   montant, vente d'un actif, ouverture de compte. Et vérifier avec Dougs
   qu'un mandat de DG non rémunéré, tenu par une société étrangère, ne
   crée aucune difficulté fiscale ou sociale pour Romain.
5. **La clause d'apport en industrie (art. 11)** : clause type, sans
   objet ici. La retirer, sauf si Romain apporte son travail contre des
   actions (question 8 de la section 5, toujours ouverte).
6. **L'inaliénabilité** : absente. L'ajouter maintenant coûte moins cher
   qu'après, puisqu'elle demande l'unanimité : 3 ans sans cession possible,
   sauf accord des deux. *Écartée le 16/12/2026 par Roland : renvoyée au pacte, voir section 10.* Les autres absences (sortie conjointe, sortie
   forcée, propriété du code, non-concurrence, départ d'un associé) vont
   dans le pacte.

Rien n'est à signer avant que ces points soient revus : le droit de
rétractation chez Dougs est déjà tombé (statuts mis à disposition), mais
les corrections des points essentiels restent gratuites.

---

## 8. Le pacte d'associés : partir de celui de Com'2

Le pacte signé pour l'agence Com'2 (Drive, « Pacte d'associés.pdf »,
16 pages) est un bon squelette. Mais **les rôles sont inversés** : chez
Com'2, Option & Solution est l'investisseur minoritaire (20 %) face au
fondateur Lilian ; chez TimOps, Option & Solution est majoritaire et
présidente, et c'est Romain le minoritaire. Il faut donc relire chaque
clause en se demandant qui elle protège. Et Com'2 est une SARL : les
renvois à l'article L.223-14 et au « gérant » deviennent L.227-14 et
« président » en SAS.

### Ce qu'on reprend presque tel quel

- **Définitions, déclarations, primauté du pacte sur les statuts**
  (articles 1 à 4).
- **La notification de tout projet de cession** avec l'identité de
  l'acheteur, son bénéficiaire final et le prix (article 7).
- **La préemption** à 30 jours, sur la totalité des titres, prix fixé par
  un expert (article 1843-4) en cas d'opération complexe (article 8).
- **La sortie conjointe** (article 9) : si des associés détenant plus de
  50 % vendent, l'autre peut vendre au même prix. Chez TimOps, c'est la
  protection de Romain : à garder, elle rassure le minoritaire.
- **La sortie forcée** (article 10) : sur une offre pour 100 % acceptée
  par 50 %, tout le monde vend. Chez TimOps, mettre le seuil à 70 % (Roland
  peut vendre toute la société seul) et ajouter un prix plancher, sinon
  Romain refusera.
- **Le changement de contrôle** (article 12) : si la holding d'un associé
  change de mains, l'autre peut racheter ses titres à dire d'expert. À
  écrire dans les deux sens (ATS Capital et Option & Solution).
- **La coordination avec l'agrément**, l'engagement de vote et le mandat
  donné au président pour signer l'agrément (article 13).
- **L'anti-dilution** (article 16), la durée de 10 ans renouvelable par
  5 ans (article 17), la société « gestionnaire du pacte » (article 18),
  la confidentialité (article 19), l'adhésion des nouveaux associés
  (article 20), les notifications par recommandé ou courriel confirmé
  (article 21), la loi française (article 22), la renonciation à
  l'imprévision (article 23).

### Ce qu'on retourne

- **Le droit d'information renforcé** (article 6) : chez Com'2, c'est
  Roland qui le reçoit. Chez TimOps, c'est Romain : un point trimestriel
  (chiffre d'affaires, trésorerie, clients, décisions), ce qui évite toute
  suspicion à 9 000 km.
- **L'option d'achat et de vente à tout moment** (article 11) : chez
  Com'2, le fondateur peut racheter l'investisseur quand il veut, et
  l'investisseur peut lui revendre quand il veut. Chez TimOps, une option
  ouverte « à tout moment » serait trop brutale pour Romain. La remplacer
  par la clause de départ (ci-dessous), avec des cas précis.

### Ce qui manque au pacte de Com'2 et qu'il faut ajouter

1. **Rôles et engagements** : Romain sur le développement et la
   maintenance de l'appli, Roland sur le commercial, l'image et les
   clients de BTP Performance ; le temps consacré.
2. **Propriété intellectuelle** : cession écrite à TimOps de tout le code
   écrit par Romain ou ATS Capital pour TimOps (droits d'auteur), la
   marque au nom de TimOps. C'est la clause la plus importante : sans
   elle, la valeur de TimOps appartient à Romain.
3. **Limites de pouvoirs du DG** (si Dougs ne les met pas dans les
   statuts).
4. **Politique de dividendes** : réinvestir d'abord, puis une règle
   écrite (par exemple distribuer au moins 30 % du résultat dès que la
   trésorerie couvre trois mois de charges), puisque Romain n'est payé
   qu'en dividendes. Comptes courants : qui avance quoi, rémunérés ou non.
5. **Conventions entre sociétés** (Option & Solution, BTP Performance,
   Citadelle, ATS Capital) : à prix de marché, écrites, connues des deux.
6. **Départ d'un associé** (bon ou mauvais départ) : départ volontaire
   avant 3 ans, faute grave, arrêt du travail sur l'appli ; prix à la
   valeur nominale ou décotée pour un mauvais départ, à dire d'expert
   pour un bon départ. Formule de valorisation fixée d'avance (par exemple
   un multiple du chiffre d'affaires récurrent).
7. **Inaliénabilité** : écartée le 16/12/2026 (voir section 10, point 6). La protection contre un départ de Romain passe par le mauvais départ (point 6 ci-dessus).
8. **Non-concurrence et non-sollicitation** : pas d'activité concurrente
   de secrétariat ou de logiciel de gestion pour le BTP, pendant la
   présence au capital et 2 ans après, en France ; pas de débauchage des
   secrétaires ni des clients.
9. **Blocage** : médiation, puis clause de rachat.
10. **Décès et incapacité** du dirigeant d'une holding.
11. **Langue** : version française qui fait foi, traduction anglaise pour
    Romain.

### Comment le faire rédiger

Trois options :
- **Dougs** : clauses sur mesure facturées en plus ; leur demander un
  devis en joignant le pacte de Com'2 et la liste ci-dessus.
- **Maître G.**, qui s'occupe déjà de la marque : un seul interlocuteur
  pour la propriété intellectuelle et le pacte.
- **Adapter nous-mêmes le pacte de Com'2** avec la liste ci-dessus, puis
  faire relire par un avocat : le moins cher, mais la relecture reste
  indispensable (clauses de départ et de non-concurrence souvent
  annulées si mal écrites).

Ma recommandation : **faire relire par Maître G. une version adaptée par
nos soins**, signée en même temps que les statuts ou juste après
l'immatriculation, et en tout cas avant que Romain écrive du code pour
TimOps.

**Décidé le 16/12/2026 (Roland)** : on demande d'abord à Dougs s'il peut
s'occuper du pacte. Le pacte de Com'2 ne lui est pas transmis (il a une
clause de confidentialité, article 19) : il nous sert seulement à dresser
la liste des clauses ci-dessus.
Garder la relecture de la clause de propriété intellectuelle par
Maître G.

**Réponse de Dougs (Florian, 17/12/2026)** et article d'aide « Pacte
d'associés : que faut-il savoir ? » (aide.dougs.fr) :
- pacte sur mesure **à partir de 540 € HT**, après un rendez-vous avec un
  juriste, confirmé seulement une fois le devis de création accepté ;
- premier projet sous 1 à 2 semaines, puis allers-retours ;
- avenant au pacte : 80 € HT de l'heure ;
- si le pacte vient après l'immatriculation et oblige à retoucher les
  statuts : 150 € HT + 34 € de débours ;
- mise en garde appuyée contre les pactes rédigés avec une IA ou un modèle
  (clauses nulles, contradictions avec les statuts).
Rien n'oblige à passer par Dougs : le pacte est un contrat privé entre
associés, sans formalité ni dépôt, indépendant de la prestation de
création. Le vrai risque est la qualité des clauses sensibles (départ,
non-concurrence, sortie forcée, propriété intellectuelle) et leur
cohérence avec les statuts, d'où une relecture par un professionnel.

**Décidé le 18/12/2026 (Roland)** : on prépare le pacte nous-mêmes en
partant du pacte de Com'2, croisé avec les recommandations de Dougs, les
nôtres et une recherche juridique. Résultat : le tableau de concordance, les
incohérences avec les statuts et les décisions à prendre avec Romain sont
dans `reports/Pacte entre associés SAS Ropsiago.md` (notes sources dans
`research_notes/Pacte entre associés SAS Ropsiago/`). Constat vérifié dans
les statuts du 14/12 : l'article 27 fixe la majorité des 2/3 pour modifier
les statuts, qu'Option & Solution atteint seule avec 70 %.

**Projet de statuts du 21/12/2026 (Florian), relu le 21/12** : 34 pages,
avec la liste des souscripteurs et l'autorisation de domiciliation. Intégré :
dénomination seule (plus de nom commercial TimOps), dépôt chez Qonto, limites
de pouvoirs de la DG (accord écrit de la Présidente au-delà de 2 000 € HT,
emprunts, embauches, PI, comptes bancaires, conventions, actions en justice),
article 12 (adhésion au pacte), article 30 renforcé. Florian est allé plus
loin sur l'article 30 : Roland et Romain interviennent à titre personnel et
**cèdent** à la Société, à l'immatriculation, les Créations antérieures
(prototype, code, maquettes, logo, noms de domaine), avec les mentions de
l'article L.131-3. La cession du code antérieur est donc réglée par
les statuts. Pour le code futur, la cession globale d'œuvres futures est nulle
(article L.131-1) : le pacte doit garder la page de confirmation signée à
chaque version majeure. Reste à corriger :
- signatures : Roland et Romain doivent signer à titre personnel comme
  Intervenants, en plus des deux sociétés ;
- article 30 : préciser les conditions financières de la cession (sans
  rémunération distincte, en contrepartie de l'intérêt des cédants au projet ;
  éviter « à titre gratuit », moins sûr si une société cède) ;
  deux paragraphes « porte-fort » et deux définitions des « Créations » font
  doublon ;
- article 12 : « les cessions aujourd'hui libres » (tournure reprise de notre
  mail) à remplacer par « les cessions libres visées ci-dessous », et fixer
  le prix de la rétrocession (à dire d'expert, article 1843-4 du Code civil) ;
- article 42 : il renvoie à une Annexe 1 qui n'est pas jointe ; Roland ne
  veut pas de tableau de reprise (reprise par décision des associés après
  l'immatriculation), donc retirer cette ligne ; coquille « aux nom ».
Dépôt du capital (réponse de Florian) : valider le projet sur l'espace Dougs,
puis bouton « Déposer mon capital » ; chaque associé vire sa part depuis le
compte de sa société ; fonds déposés sous 12 à 24 h ; attestation à renvoyer.
Autorisation de domiciliation à faire signer par le propriétaire du 395 rue
de la Bataillarde. Florian est absent la semaine du 28/12 ; le service
juridique de Dougs assure le suivi.

---

## 9. Ce que change le rendez-vous avec Maître G. (11/12/2026)

### Le nom de la société n'est plus TimOps

Décision du 11/12 (`decisions.md`). **TimOps devient la marque, et la
société prend un autre nom.** Raisons données par Maître G. :
- si la société s'appelle TimOps, elle a le droit de porter ce nom : on ne
  peut plus lui faire payer une licence de marque, ni retirer la marque
  pour la loger ailleurs sans que ça se voie en cas de contrôle ;
- une marque se défend mieux qu'un nom de société : il suffit de prouver
  la ressemblance, alors qu'un nom de société oblige à agir en concurrence
  déloyale, avec un préjudice à prouver.

Au départ, **c'est la société qui dépose et détient la marque.** Plus
tard, on pourra la faire remonter vers une structure au-dessus.

**Ce que ça change chez Dougs** :
- **Ne pas valider le projet de statuts le 14/12.** Écrire à Dougs que le
  nom change et demander un nouveau projet. Le reste des corrections
  (section 7) part dans le même mail.
- La création reste visée pour début janvier.

**Choisir le nom** (Roland et Romain) :
- un nom neutre, sans « TimOps » dedans ;
- libre dans l'annuaire des entreprises et à l'INPI ;
- facile à écrire pour la banque et les documents.

Peu importe s'il plaît : les clients ne verront que TimOps.

**Pistes du 11/12**, toutes sans aucune société du même nom au registre
(vérifié le 11/12 sur recherche-entreprises.api.gouv.fr) :
- **Ossatura**, l'ossature qui porte le bâtiment ;
- **Coulissia**, les coulisses, le back-office ;
- **Assidea**, assistance et idée ;
- **Ordomur**, l'ordre et les murs ;
- **Plumebat**, la plume du bâtiment.

Les noms courants sont déjà pris (Nivolet, Margeriaz, Socle Services,
Duo Bâti, Kalyo, Orvia…).

**Pistes à partir des prénoms et noms des associés** (Roland Buffet et
Romain Gache), libres au registre le 11/12 :
- **Duoro**, le duo des deux « Ro » (Roland et Romain), qui rappelle aussi
  le Douro, le fleuve du Portugal : la piste préférée ;
- **Rogabu**, Ro, Ga(che) et Bu(ffet) ;
- **Rolmain**, Roland et Romain fondus en un mot ;
- **Gabufé**, Gache et Buffet, plus fantaisie ;
- **Ro2GB**, les initiales, mais il ressemble à un code.

Écartés : RGB (238 sociétés, dont une entreprise du bâtiment, R.G.B),
2RGB et Ergebe (déjà pris), Ro Carré (une entreprise du bâtiment s'appelle
déjà R.O. Carré Bâtiment), Gaffet (pris, et il évoque la gaffe), Bugache
(il évoque le bug et le gâchis). Point de vigilance : un nom tiré des
personnes reste attaché à elles si l'un des deux sort un jour ; un jeu de
mots discret comme Duoro vieillit mieux qu'un nom de famille en clair.

**Pistes plus originales**, libres au registre le 11/12 :
- **Olyfant** : l'olifant est le cor de Roland, dans la Chanson de Roland,
  celui qu'il sonne pour appeler à l'aide ; TimOps, c'est l'aide qui
  répond quand l'artisan appelle. L'orthographe « Olifant » est déjà prise
  (80 sociétés) : Maître G. devra juger si la proximité gêne ;
- **Truelle & Plume** : la truelle du bâtiment et la plume du secrétariat ;
- **Gâche & Buffet** : les deux noms des associés sont des mots du métier
  (la gâche de la serrure, gâcher le plâtre ; le buffet du menuisier) ;
- **Opsidienne** : « Ops » (TimOps) dans l'obsidienne, une pierre
  volcanique dure. Deux sociétés « Opsidian » existent : à vérifier ;
- **Ropsa** : les deux « Ro » et « Ops », neutre.

Écartés : Durandal (l'épée de Roland, 201 sociétés), Roncevaux, Paladin,
Olifant, Mortaise, Faîtière, La Gâche (tous pris).

**Premier contrôle côté marques (data.inpi.fr, 11/12)**, qui couvre les
marques françaises, européennes et internationales :
- **Truelle & Plume** : aucune marque, aucune société. Le nom le plus sûr
  à ce stade ;
- **Olyfant** : aucune marque identique ; la plus proche est « OLYFIT »
  (fitness, enregistrée notamment en classe 35), et une cinquantaine de
  marques « Olifant » existent dans d'autres classes (jouets, véhicules…).
  Risque de ressemblance à faire juger par Maître G. ;
- les autres noms n'ont pas pu être vérifiés : le site de l'INPI bloque
  les recherches répétées.

Ce contrôle ne remplace pas la recherche de similarité de Maître G. :
il ne repère que les noms proches à l'écrit, pas les ressemblances de son
ou de sens.

Aucune vérification n'est encore faite côté marques (INPI) : Maître G.
doit vérifier le nom retenu dans les classes 35 et 42, car un nom de
société peut aussi entrer en conflit avec une marque déjà déposée.

**Une question à poser à Maître G.** : peut-on déclarer TimOps comme nom
commercial au registre ? Ce nom commercial créerait-il le même droit
gênant que la dénomination ? Pendant la visio, elle a dit oui, mais vite.

### La remontée de la marque et du code vers les holdings

Maître G. propose, plus tard, de loger la marque et le code au-dessus de
la société d'exploitation. Celle-ci paie alors une redevance de licence,
qui remonte aux holdings. Elle voit deux montages :
- **une holding de propriété intellectuelle commune** aux deux associés.
  C'est sa préférence ;
- **une copropriété entre Option & Solution et ATS Capital.** Sans
  contrat, ce serait 50/50 et non 70/30. Il faudrait l'accord des deux
  pour toute cession. C'est un vrai risque en cas de désaccord.

**Mon avis** :
- c'est utile le jour où il y aura plusieurs sociétés d'exploitation
  (franchise, réseau, autres pays, autres métiers) ;
- au démarrage, garder la marque et le code dans la société suffit ;
- la seule chose à faire dès maintenant, c'est **le nom distinct**, qui
  garde cette porte ouverte.

Avant tout montage, **Manu** doit valider trois points :
1. une redevance entre sociétés liées doit être au prix de marché. Sinon,
   c'est un acte anormal de gestion ou une rémunération déguisée ;
2. une redevance versée vers la Bulgarie pose la question de la retenue à
   la source ;
3. il faut vérifier l'effet de la redevance sur le taux réduit d'IS.

### La propriété du code de Romain : la clause la plus importante

Ce qu'a dit Maître G. :
- **le code appartient à celui qui l'écrit** (droit d'auteur, personne
  physique), même s'il est associé. Il n'appartient pas automatiquement à
  la société ;
- si Romain part, il part avec « le cœur de l'innovation ». Or la société
  « n'aura de valeur que par ça ».

Ce qu'il faut mettre en place, **à rédiger quand tout va bien** :
1. **Dans les statuts et dans le pacte**, poser le principe : tout ce que
   Romain (ou ATS Capital) développe pour la société lui est cédé. Romain
   s'engage à **réitérer la cession à première demande**.
2. **Une cession écrite à la sortie du logiciel** (version 1) : la liste
   des droits cédés, le territoire, la durée, le prix. Les évolutions
   suivantes sont couvertes par le pacte.
3. **Une nouvelle cession à son départ**, s'il part, pour solder ce qui
   a été développé depuis.

Trois points à ajouter, que Maître G. n'a pas cités :
- **le code déjà écrit** avant la création (prototype, maquettes, logo
  imaginé par Romain) doit être cédé lui aussi. La société n'existe pas
  encore, donc la cession se fait à l'immatriculation ;
- **la chaîne des droits** : si Romain fait coder une partie par un
  freelance ou par ATS Capital, il faut une cession écrite à chaque
  maillon. Même chose pour le logo, s'il a été retouché par quelqu'un ;
- **le prix de la cession** : un euro symbolique, ou une valeur dans
  l'apport ? C'est la question 8 de la section 5 (Romain apporte-t-il le
  développement contre ses actions ?), qui devient urgente.

### Les autres points du rendez-vous

- **L'antériorité** : Maître G. lance la recherche, avec un rapport sous
  72 heures. Si TimOps passe, le dépôt peut se faire au nom de la société
  en formation.
- **Le partenariat avec le cabinet** :
  - le cabinet gère les impayés jusqu'à l'injonction de payer ;
  - c'est le relais quand la relance de TimOps ne suffit plus ;
  - ça conforte le retrait du « recouvrement » de l'objet social.
- **La réunion de travail au cabinet** a lieu le mardi 12/01/2027 à
  10 h 30.

Le détail est dans `depot-marque.md`.

---

## 10. Le projet de statuts de Ropsiago (reçu le 14/12/2026)

Dougs (Florian) a renvoyé le 14/12 un projet de 32 pages au nom de
**Ropsiago**, avec **TimOps comme nom commercial**, et un article 30 sur la
propriété intellectuelle. Il demande des précisions sur les pouvoirs du
directeur général. Contrôle fait le 15/12 par Claude, à faire confirmer par
Maître G. pour la partie marque.

### Le point qui touche la marque : « TimOps » en nom commercial (article 3)

L'article 3 écrit : « La société a pour nom commercial : TimOps ». Or un
nom commercial est, comme la dénomination, un **droit antérieur propre à la
société** (article L. 711-3 du code de la propriété intellectuelle). C'est,
en plus faible, le problème que Maître G. voulait éviter en changeant le nom
de la société : le jour où la marque remonte vers une holding, Ropsiago
garderait son propre droit sur « TimOps ».

Trois raisons de le **retirer des statuts** :
1. **Rien ne l'impose.** Le nom commercial n'a pas à figurer dans les
   statuts ; il se déclare au registre, et peut être ajouté ou retiré par une
   simple formalité. Dans les statuts, l'enlever plus tard demanderait une
   décision aux deux tiers.
2. **L'ordre des opérations.** Les statuts et l'annonce légale rendent
   « TimOps » public. La marque doit être **déposée avant**, sinon n'importe
   qui peut la déposer en voyant l'annonce.
3. **La SARL TIMOPS de La Réunion** (logiciel, créée en 2025) a une
   dénomination antérieure. Afficher « TimOps » en nom commercial d'une
   société dont l'objet commence par l'édition de logiciels rapproche les
   deux. À faire juger par Maître G. avec son rapport d'antériorité.

Ce qu'on demande : **supprimer la ligne du nom commercial**, utiliser TimOps
comme marque déposée par la société, et ne déclarer le nom commercial au
registre qu'après le dépôt de la marque, si Maître G. le confirme par écrit
(la question posée le 11/12 a reçu un « oui » rapide en visio).

### Nos six corrections du 10/12 : où on en est

| N° | Correction | Dans le projet du 14/12 |
| --- | --- | --- |
| 1 | Capital et registre d'ATS Capital | **Corrigé** : 100 € de capital, registre bulgare n° 208884364. **Vérifié le 16/12/2026 au registre du commerce bulgare** : EOOD immatriculée le 14/07/2026, capital de 100 € entièrement libéré, Romain gérant et associé unique, siège 25 bd Vitosha, 2e étage, appartement 3, Sofia |
| 2 | Découpage du capital | **Rien à changer** : 150 actions de 10 €, 105 pour Option & Solution et 45 pour ATS Capital, c'est ce que Roland et Romain veulent (Roland, 15/12/2026). La proposition de 1 500 actions de 1 € était une idée de Claude, jamais retenue |
| 3 | Retirer le recouvrement de l'objet social | **Corrigé** : le recouvrement a disparu. Les relances pour les clients entrent dans « l'assistance administrative, commerciale et de gestion pour le compte des entreprises », comme Dougs le confirme |
| 4 | Limiter les pouvoirs du directeur général | **Pas fait** : Dougs attend notre liste (ci-dessous) |
| 5 | Retirer l'apport en industrie | **Pas fait** : les paragraphes restent aux articles 11 et 16. À retirer, sauf si Romain apporte son travail contre des actions (question 8, toujours ouverte) |
| 6 | Ajouter l'inaliénabilité | **Abandonné dans les statuts, renvoyé au pacte** (Roland, 16/12/2026). Avec 105 actions sur 150, l'agrément à la majorité simple (art. 12), la préemption (art. 13), la clause de changement de contrôle et l'exclusion aux deux tiers suffisent déjà à empêcher Romain de céder sans Roland. L'inaliénabilité lierait aussi Roland pendant 3 ans (pas de vente de Ropsiago ni d'entrée d'un investisseur sans l'accord de Romain). Le vrai risque, un départ de Romain avant la fin de l'appli, se traite dans le pacte par le mauvais départ |

### L'article 30 sur la propriété intellectuelle : bon, mais incomplet

C'est la clause demandée par Maître G. : tout ce que les associés et
dirigeants créent pour la société (code, bases, designs, **marques, noms de
domaine**) lui appartient, avec l'engagement de signer les cessions à
première demande, même après un départ, et une garantie sur les licences
libres. Quatre trous :
1. **Romain n'est pas engagé personnellement.** Les associés sont des
   sociétés (Option & Solution, ATS Capital) ; Romain ne signe qu'en
   représentant d'ATS. Or c'est lui, personne physique, qui écrit le code et
   détient le droit d'auteur. Il faut qu'il **intervienne aux statuts à titre
   personnel** pour souscrire l'article 30 (et Roland aussi, par symétrie).
2. **Les créations d'avant la société** : le prototype, les maquettes, le
   logo, le nom de domaine timops déjà réservé. L'article ne vise que ce qui
   est fait « dans le cadre de l'activité de la Société ». Ajouter une phrase
   qui les vise expressément, avec leur cession à l'immatriculation.
3. **La loi annule la cession globale des œuvres futures** (article L. 131-1
   du code de la propriété intellectuelle). L'article 30 reste donc une
   promesse : il faut toujours les cessions écrites prévues avec Maître G.
   (à la version 1, puis au départ), chacune avec la liste des droits, le
   territoire, la durée et le prix.
4. **Le prix** : l'article ne dit pas si la cession est gratuite ou payée.
   Le lier à la question 8.

### Les noms de domaine et la marque à faire reprendre (article 42)

L'article 42 ne fait reprendre par la société que l'ouverture du compte et
les frais de création. Y ajouter :
- **le dépôt de la marque TimOps au nom de la société en formation** et les
  honoraires de Maître G. ;
- **la réservation des noms de domaine** (timops, ropsiago), à transférer au
  nom de la société s'ils sont au nom de Roland ou de Romain.

### La réponse à Dougs sur les pouvoirs du directeur général

Proposition : ATS Capital, directrice générale, représente la société comme
la présidente vis-à-vis des tiers, mais doit obtenir **l'accord écrit
préalable de la présidente** pour :
- tout emprunt, découvert, caution ou garantie ;
- toute embauche, rupture de contrat de travail ou fixation de salaire ;
- tout engagement ou dépense de plus de 2 000 € HT (montant à choisir) ;
- toute cession, licence ou nantissement d'un actif, et **en particulier de
  la marque, du logiciel, du code et des noms de domaine** ;
- l'ouverture ou la fermeture d'un compte bancaire, et les moyens de paiement ;
- toute convention avec un associé, un dirigeant ou une société liée ;
- toute action en justice, transaction ou création de filiale.

Le pouvoir technique de Romain sur l'appli (hébergement, abonnements
techniques sous le seuil) reste libre. Attention (corrigé le 16/12/2026) : même écrites dans les statuts, ces
limites ne sont jamais opposables aux tiers (article L. 227-6 du Code de
commerce) ; une banque peut se prévaloir d'un emprunt signé par la DG.
Elles engagent la DG envers la société : le dépassement est une faute
(révocation, responsabilité, exclusion pour violation des statuts). Les
écrire dans l'article 19 les rend stables et visibles. La protection
pratique vis-à-vis des tiers passe par les droits d'accès bancaires de la
DG (plafonds, double validation).

### Les questions nouvelles

- **L'objet social s'est élargi** à la formation professionnelle et aux
  contenus éditoriaux. La formation des dirigeants et des conjointes reste à
  BTP Performance (entrée obligatoire de la formule « bras droit »). La
  garder dans l'objet de Ropsiago est sans danger, mais toute formation
  vendue par Ropsiago partagerait la marge avec Romain : à traiter dans le
  pacte (conventions entre sociétés).
- **Le premier exercice** va jusqu'au 30/06/2028, soit environ 18 mois pour
  une immatriculation en janvier 2027 : voulu, à confirmer avec Manu.

### Les erreurs de plume à signaler

- Les renvois à « l'article 39 » pour les Notifications et la signature
  électronique (articles 1, 24, 26, 28) visent en réalité l'article 40.
- Article 3 : « La société à pour nom commercial » (si la ligne reste).
- Signatures : « mandat dePrésidente », « mandat deDirectrice Générale ».
- Article 6 : date du certificat de la banque en blanc (normal à ce stade).

### Ce qui va dans le pacte, pas dans les statuts

La sortie conjointe, la sortie forcée, le départ d'un associé, la
non-concurrence, le droit d'information de Romain, la politique de
dividendes et les conventions entre sociétés (section 8). On s'en occupe
après la validation des statuts.

---

## Sources

- BOFiP, taux réduit d'IS des PME et sociétés interposées (§ 120, 160, 190,
  240) : https://bofip.impots.gouv.fr/doctrine/BOI-IS-LIQ-20-10
- BOFiP, exonération de retenue à la source, article 119 ter :
  https://bofip.impots.gouv.fr/bofip/4412-PGP.html
- Rapport du Sénat sur la convention France-Bulgarie (participation
  substantielle, seuil de 25 %) :
  https://conferenceconsensuslogement.senat.fr/leg/1986-1987/i1986_1987_0293.pdf
- Convention France-Bulgarie, texte officiel :
  https://www.impots.gouv.fr/sites/default/files/media/10_conventions/bulgarie/bulgarie_convention_ir_modifiee_cml.pdf
- Article 244 bis B et sociétés européennes (CMS) :
  https://cms.law/en/fra/legal-updates/cession-de-participations-substantielles-par-les-societes-europeennes-un-assouplissement-bienvenu
- Article 244 bis B (Option Finance) :
  https://www.optionfinance.fr/entreprise-expertise/plus-value-de-cession-de-titres-de-societes-francaises-un-contentieux-a-venir-pour-les-societes-residentes-detats-tiers.html
- Fiscalité bulgare 2026 (Deloitte) :
  https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-bulgariahighlights-2026.pdf
- Retenues à la source en Bulgarie (PwC) :
  https://taxsummaries.pwc.com/Bulgaria/Corporate/Withholding-taxes
- Article 123 bis, BOFiP :
  https://bofip.impots.gouv.fr/bofip/12856-PGP.html
- PFU à 31,4 % en 2026 (La finance pour tous) :
  https://www.lafinancepourtous.com/2025/12/17/csg-un-taux-a-double-vitesse-pour-2026/
- Bénéficiaires effectifs (Service public) :
  https://entreprendre.service-public.gouv.fr/vosdroits/F36703
- Définition européenne des PME, recommandation 2003/361 :
  https://eur-lex.europa.eu/eli/reco/2003/361/oj
- Apport-cession, article 150-0 B ter, BOFiP 2026 :
  https://bofip.impots.gouv.fr/bofip/12038-PGP.html
- Régime mère-fille, BOFiP :
  https://bofip.impots.gouv.fr/doctrine/BOI-IS-BASE-10-10-10-10
- Retenue à la source 2026 pour les non-résidents (NBE avocats) :
  https://www.nbe-avocats.fr/articles/fiscal/retenue--la-source-sur-les-dividendes-verss-aux-non-rsidents--ce-qui-change-en-2026/
- Majorités et agrément en SARL et SAS (Dougs) :
  https://www.dougs.fr/blog/minorite-de-blocage/
