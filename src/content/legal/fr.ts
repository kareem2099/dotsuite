// Pages juridiques générales, en français. Traduction du texte anglais (en.ts), qui prévaut en cas de différence.
import type { LegalTexts } from "./types";

const fr: LegalTexts = {
  updated: "Dernière mise à jour : 11 décembre 2026",
  translationNote: "Ceci est une traduction. En cas de différence avec la version anglaise, la version anglaise prévaut.",
  languages: "Langues",
  pricingLabel: "Tarifs",
  terms: {
    title: "Conditions d'utilisation",
    description: "Les conditions de votre compte DotSuite, des forfaits payants, des paiements via notre revendeur (Lemon Squeezy, en transition vers Paddle), de l'usage acceptable et de la responsabilité.",
    body: `
En créant un compte DotSuite, en achetant un forfait DotSuite ou en utilisant un service DotSuite, vous acceptez les présentes Conditions. Si vous ne les acceptez pas, n'utilisez pas les services.

## 1. Qui nous sommes

DotSuite est fourni par Kareem Ehab, un particulier établi en Égypte (« DotSuite », « nous »). Contact : [support@dotsuite.dev](mailto:support@dotsuite.dev).

## 2. Champ d'application

Ces Conditions couvrent dotsuite.dev, votre compte DotSuite et tous les produits et services DotSuite : extensions VS Code (comme DotShare), outils de bureau et Python (comme DotScramble), la CLI et le serveur MCP de DotShare, les applications Android et les services cloud qui les font fonctionner (compte, licences, planification, stockage des médias).

Certains produits ont des conditions supplémentaires, liées depuis la page du produit et listées à la section 15. Elles s'appliquent en plus des présentes Conditions pour ce produit et ne prévalent que sur les points propres à ce produit. Les paiements, abonnements et remboursements pour tout achat sur dotsuite.dev relèvent toujours des présentes Conditions et de la [Politique de remboursement](/{locale}/refund-policy). Les achats effectués via Google Play relèvent des conditions de Google Play (section 6).

## 3. Votre compte

- Fournissez des informations exactes et tenez-les à jour.
- Gardez vos identifiants confidentiels. Vous êtes responsable de l'activité de votre compte.
- Prévenez-nous immédiatement si vous soupçonnez une utilisation non autorisée.
- Vous devez avoir la capacité juridique d'accepter ces Conditions. Lorsque la loi exige l'autorisation d'un parent ou d'un tuteur, obtenez-la d'abord.

## 4. Forfaits payants et tarifs

Les forfaits et tarifs actuels figurent sur la [page Tarifs](/{locale}/pricing). Les prix sont affichés avant le paiement ; les taxes sont calculées lors du paiement.

| Type de forfait | Fonctionnement |
| --- | --- |
| Abonnement (mensuel ou annuel) | Se renouvelle automatiquement à la fin de chaque période jusqu'à résiliation. |
| Durée fixe (un mois ou un an) | Un paiement pour un mois ou un an du produit indiqué. Sans renouvellement. |

- Un forfait débloque uniquement le produit pour lequel il est acheté. Un forfait DotShare ne débloque pas DotScramble, et inversement.
- Les licences DotScramble peuvent être actives sur 2 ordinateurs au maximum en même temps.
- Les forfaits DotShare incluent un budget X mensuel et des limites quotidiennes de publications X, comme décrit dans la [politique de confidentialité de DotShare](/{locale}/dotshare/privacy). Le budget est réinitialisé le 1er de chaque mois (UTC) et n'a aucune valeur monétaire.
- Nous pouvons modifier les prix. Les modifications n'affectent jamais une période déjà payée, et les abonnés existants sont prévenus au moins 30 jours avant qu'un nouveau prix s'applique à leur renouvellement.

## 5. Paiements via notre revendeur

Notre processus de commande est actuellement assuré par notre revendeur en ligne Lemon Squeezy (lemonsqueezy.com), qui est le Merchant of Record (vendeur officiel) de nos commandes. Nous transférons nos ventes vers Paddle.com : les commandes passées via une page de paiement Paddle sont assurées par Paddle.com, qui est le Merchant of Record de ces commandes. La page de paiement et votre reçu indiquent quel revendeur traite votre commande. Ce revendeur traite toutes les demandes du service client et gère les retours, traite votre paiement, perçoit et reverse la taxe de vente ou la TVA, et émet votre facture ; ses conditions acheteur s'appliquent à l'achat : les [Conditions acheteur de Lemon Squeezy](https://www.lemonsqueezy.com/buyer-terms) ou les [Conditions acheteur de Paddle](https://www.paddle.com/legal/buyer-terms). DotSuite ne reçoit jamais vos données de carte complètes.

Lemon Squeezy cesse de traiter les paiements le 31 mars 2027. Tout le reste des présentes Conditions et de la Politique de remboursement s'applique de la même manière, quel que soit le revendeur qui a traité votre paiement.

## 6. Achats via Google Play

Les achats intégrés et les pourboires dans les applications Android DotSuite sont traités par Google Play selon les conditions de Google Play. Leurs remboursements suivent les politiques de remboursement de Google Play et la loi qui vous est applicable ; vous pouvez aussi nous contacter.

## 7. Résiliation

Vous pouvez résilier un abonnement à tout moment depuis la page Upgrade du produit dans votre tableau de bord (par exemple Tableau de bord → DotShare → Upgrade). La résiliation arrête les renouvellements futurs ; vous gardez l'accès jusqu'à la fin de la période payée. Les remboursements relèvent de la [Politique de remboursement](/{locale}/refund-policy).

## 8. Usage acceptable

Vous êtes responsable du contenu que vous publiez, planifiez ou stockez via DotSuite, et du respect des conditions des plateformes sur lesquelles vous publiez (comme X, LinkedIn, Bluesky, Mastodon, Telegram, Discord et Dev.to). Vous ne devez pas utiliser DotSuite pour :

- du contenu sexuellement explicite ou pour adultes ;
- la promotion ou la vente de drogues illégales ou de substances contrôlées ;
- les jeux d'argent illégaux, les systèmes pyramidaux ou la fraude financière ;
- le piratage ou la violation de la propriété intellectuelle d'autrui ;
- l'incitation à la violence, au terrorisme, à la haine ou à la discrimination ;
- le spam, la publication automatisée de masse ou l'abus de notre infrastructure de planification ou de publication ;
- l'usurpation trompeuse de l'identité d'une personne, d'une organisation ou d'une marque ;
- les logiciels malveillants, l'hameçonnage ou les contenus destinés à nuire à autrui ;
- la collecte ou le stockage de données personnelles d'autrui sans consentement ;
- le contournement des paiements, des vérifications de licence, des budgets ou des limites d'utilisation ;
- tout ce qui enfreint la loi qui vous est applicable ou qui nous est applicable.

## 9. Suspension et fermeture

Nous pouvons supprimer du contenu, suspendre ou fermer un compte qui enfreint ces Conditions. Sauf en cas de violation grave, nous vous en indiquons la raison et vous donnons d'abord la possibilité de répondre. Vous pouvez faire appel dans les 14 jours en écrivant à support@dotsuite.dev.

Si nous fermons un compte pour violation, les abonnements actifs sont résiliés et aucun remboursement n'est dû pour la période restante, sauf si la loi l'exige. Si nous cessons de proposer un produit payant, nous remboursons la partie non utilisée de toute période prépayée.

## 10. Nos engagements

- Nous protégeons les identifiants et jetons stockés par un chiffrement AES-256-GCM, et nous ne vendons pas vos données personnelles.
- Nous annonçons toute modification importante de ces Conditions au moins 14 jours à l'avance.
- Nous fournissons une assistance raisonnable pour les questions de compte et de facturation à support@dotsuite.dev.

## 11. Vos droits

- Résilier un abonnement à tout moment depuis la page Upgrade du produit dans votre tableau de bord.
- Supprimer votre compte dans Tableau de bord → Paramètres. Avant la suppression, le tableau de bord vous demande de résilier chaque abonnement actif et de finaliser toute demande de remboursement, et vous permet de demander le remboursement des paiements éligibles selon la Politique de remboursement. La suppression a ensuite lieu immédiatement ; consultez la [Politique de confidentialité](/{locale}/privacy) pour savoir ce qui est supprimé et ce qui est conservé.
- Obtenir une copie de vos données personnelles en écrivant à support@dotsuite.dev. Nous l'envoyons sous 30 jours.
- Déconnecter à tout moment un compte social stocké sur DotSuite depuis le tableau de bord DotShare → Comptes connectés → Déconnecter.

## 12. Logiciels open source

Certains produits DotSuite publient leur code source sous une licence open source, comme l'Apache License 2.0. Ces Conditions ne réduisent pas les droits qu'une telle licence accorde pour le code publié. Les composants tiers restent sous leurs propres licences.

## 13. Exclusion de garantie et limitation de responsabilité

Rien dans ces Conditions n'exclut ni ne limite un droit, une garantie ou une responsabilité du consommateur qui ne peut être légalement exclu selon la loi qui vous est applicable. En dehors de ces droits, les services sont fournis « en l'état », et nous ne sommes pas responsables des dommages indirects, accessoires ou consécutifs. Notre responsabilité totale est limitée au montant que vous nous avez payé au cours des 3 mois précédant la réclamation.

## 14. Droit applicable et modifications

Ces Conditions sont régies par le droit de la République arabe d'Égypte, sans préjudice des protections impératives des consommateurs du pays où vous résidez. Nous publions la date d'effet de chaque version. Les modifications importantes sont annoncées au moins 14 jours avant leur entrée en vigueur ; continuer à utiliser les services après cette date vaut acceptation.

## 15. Conditions propres aux produits

- DotShare : [Politique de confidentialité](/{locale}/dotshare/privacy)
- DotGhostBoard (Android) : [Conditions](/{locale}/dotghostboard/terms) · [Confidentialité](/{locale}/dotghostboard/privacy)
- dotglide : [Conditions](/{locale}/dotglide/terms) · [Confidentialité](/{locale}/dotglide/privacy)
- DotReminder : [Conditions](/{locale}/dotreminder/terms) · [Confidentialité](/{locale}/dotreminder/privacy)
- DotShredzilla : [Conditions](/{locale}/dotshredzilla/terms) · [Confidentialité](/{locale}/dotshredzilla/privacy)
- DotZizo : [Conditions](/{locale}/dotzizo/terms) · [Confidentialité](/{locale}/dotzizo/privacy)

## 16. Contact

Questions, appels et demandes de données : [support@dotsuite.dev](mailto:support@dotsuite.dev).
`,
  },
  refund: {
    title: "Politique de remboursement",
    description: "Remboursement intégral des forfaits non utilisés sous 14 jours (mensuel) ou 60 jours (annuel), et remboursement des forfaits utilisés.",
    body: `
Si vous n'avez pas utilisé un forfait, vous êtes intégralement remboursé : dans les 14 jours suivant un paiement mensuel, ou dans les 60 jours suivant un paiement annuel. Si vous l'avez utilisé, nous déduisons ce que vous avez utilisé, comme indiqué ci-dessous. Cette politique s'applique à tout forfait payant acheté sur dotsuite.dev (actuellement DotShare Pro et Max, et DotScramble Max), abonnements et forfaits à durée fixe confondus.

## 1. Comment faire une demande

Utilisez **Demander un remboursement** lors de la suppression de votre compte dans Tableau de bord → Paramètres, ou écrivez à [support@dotsuite.dev](mailto:support@dotsuite.dev) depuis l'adresse de votre compte DotSuite, avec la date et le montant du paiement ou votre numéro de commande. Une fois le compte supprimé, les remboursements ne peuvent plus être demandés depuis le tableau de bord. Vous pouvez aussi contacter directement le revendeur qui a traité votre commande (Lemon Squeezy ou Paddle) via le lien de votre reçu. Nous répondons sous 3 jours ouvrés.

## 2. Ce qui est remboursé

| Situation | Remboursement |
| --- | --- |
| Premier paiement pour un produit, non utilisé | Remboursement intégral : mensuel sous 14 jours, annuel sous 60 jours |
| Premier paiement mensuel, utilisé, sous 14 jours | Le paiement moins les coûts que nous avons payés pour votre utilisation (ci-dessous) |
| Premier paiement annuel, utilisé, sous 60 jours | Le paiement moins chaque mois commencé depuis le paiement, au prix mensuel, moins les coûts que nous avons payés pour votre utilisation |
| Renouvellement ou achat ultérieur du même produit | Remboursement intégral s'il n'a pas été utilisé depuis ce paiement, dans les mêmes 14 ou 60 jours ; aucun remboursement après utilisation |
| Un remboursement pour le même produit au cours des 12 derniers mois | Plus de remboursement pour ce produit pendant 12 mois |
| Débit par erreur (paiement en double, renouvellement après résiliation, erreur de facturation) | Remboursement intégral, sans limite de temps |
| Compte fermé pour violation des Conditions | Aucun remboursement, sauf si la loi l'exige |
| Nous cessons de proposer un produit payant | Remboursement de la partie non utilisée de la période prépayée |

**Utilisé** signifie, depuis le paiement : une publication publiée ou une publication X facturée via le cloud DotShare, ou toute fonction Pro utilisée dans DotScramble.

**Les coûts que nous avons payés pour votre utilisation** sont les frais payés par DotSuite à des tiers pour votre activité, comme les frais de X pour chaque publication publiée via DotShare. Ils sont affichés dans votre tableau de bord et déduits au montant réellement facturé par X.

Exemples : DotShare Pro mensuel (15 $), utilisé 10 jours avec 0,80 $ de publications X : 14,20 $ remboursés. DotShare Pro annuel (150 $), utilisé 20 jours avec 0,80 $ de publications X : 150 $ − 15 $ − 0,80 $ = 134,20 $ remboursés. DotScramble Max annuel (100 $), utilisé 40 jours : 100 $ − 2 × 10 $ = 80 $ remboursés.

## 3. Après un remboursement

- Le revendeur qui a traité votre commande (Lemon Squeezy ou Paddle) rembourse le moyen de paiement d'origine. Les banques mettent généralement 5 à 10 jours ouvrés à l'afficher.
- Tout remboursement selon cette politique met fin immédiatement à l'accès payant pour la période remboursée. Pour arrêter les renouvellements futurs, résiliez aussi l'abonnement depuis votre tableau de bord.
- Pour DotShare, les publications X déjà publiées pendant la période remboursée restent publiées.

## 4. Usage loyal

La limite de 12 mois et les déductions existent parce que chaque remboursement d'un forfait utilisé nous coûte de l'argent réel. Nous pouvons aussi refuser des demandes révélant d'autres abus, comme une rétrofacturation après un remboursement. Vos droits légaux ne sont pas affectés.

## 5. Achats hors de dotsuite.dev

Les achats effectués dans les applications Android DotSuite via Google Play suivent les politiques de remboursement de Google Play. Demandez ces remboursements à Google Play ; vous pouvez aussi nous contacter.

## 6. Vos droits légaux

Cette politique ne limite aucun droit dont vous disposez en vertu du droit de la consommation de votre pays de résidence, y compris tout droit de rétractation.

## 7. Contact

[support@dotsuite.dev](mailto:support@dotsuite.dev)
`,
  },
  privacy: {
    title: "Politique de confidentialité",
    description: "Ce que DotSuite collecte via dotsuite.dev, votre compte, les forfaits payants et les services partagés, et vos droits.",
    body: `
Cette politique explique ce que DotSuite collecte via dotsuite.dev, votre compte DotSuite, les forfaits payants et les services partagés par tous les produits. La politique de confidentialité de chaque produit ajoute les détails qui lui sont propres (section 10).

## 1. Responsable du traitement

Kareem Ehab, un particulier établi en Égypte, est responsable de vos données personnelles. Contact : [support@dotsuite.dev](mailto:support@dotsuite.dev).

## 2. Ce que nous collectons

| Données | Quand | Pourquoi |
| --- | --- | --- |
| Nom, adresse e-mail, empreinte du mot de passe, fournisseur de connexion (Google ou GitHub) | Création de compte ou connexion | Faire fonctionner votre compte et vous connecter |
| Forfait, statut d'abonnement, dates de paiement, montants, remboursements, identifiants client et abonnement du prestataire de paiement | Achat, renouvellement, résiliation ou remboursement | Accorder l'accès payé et traiter les remboursements |
| Données de licence DotScramble : identifiant anonyme de l'ordinateur, nom de l'ordinateur, version de l'application, compteurs quotidiens d'utilisation Pro | Activation de Pro, puis environ une fois par jour | Appliquer la limite de 2 ordinateurs, afficher vos appareils, répondre aux questions de support et de remboursement |
| Données cloud DotShare : comptes connectés (jetons chiffrés), publications planifiées, relevés du budget X | Utilisation de la planification cloud DotShare ou des publications X | Publier et planifier vos publications ; voir la [politique de confidentialité de DotShare](/{locale}/dotshare/privacy) |
| Journaux de distribution des e-mails | Lorsque nous vous envoyons un e-mail | Examiner les e-mails qui n'arrivent pas (section 5) |
| Messages que vous nous envoyez | Lorsque vous contactez le support | Vous répondre |
| Données de base d'utilisation et de performance, sans cookies publicitaires | Lorsque vous visitez dotsuite.dev | Garder le site rapide et fonctionnel |

DotScramble traite vos photos sur votre ordinateur. Les photos, les noms de fichiers et leurs métadonnées ne quittent jamais votre appareil, et le forfait gratuit n'envoie rien. Avec Pro, l'identifiant de l'ordinateur est une empreinte à sens unique de l'identifiant machine du système, le nom de l'ordinateur est le système d'exploitation et le nom d'hôte, et les compteurs quotidiens ne sont que des nombres : photos enregistrées avec Pro, traitées par lot ou nettoyées avec les modes de métadonnées Pro, et exécutions de détection IA ou d'AI Evasion.

## 3. Paiements

Notre revendeur en ligne est le Merchant of Record des achats sur dotsuite.dev : actuellement Lemon Squeezy, et Paddle.com à mesure que nous y transférons nos ventes ; votre reçu indique qui a traité votre paiement. Le prestataire collecte directement vos données de paiement, votre adresse de facturation et vos informations fiscales, selon sa propre politique de confidentialité. DotSuite ne reçoit que ce dont il a besoin pour gérer votre forfait : votre e-mail, le produit et le forfait, les montants, les dates, le statut, le pays et les identifiants du prestataire. DotSuite ne reçoit jamais votre numéro de carte complet. Les achats dans les applications Android sont traités par Google Play.

## 4. Prestataires

Nous ne partageons des données qu'avec les prestataires qui aident à faire fonctionner DotSuite, et seulement ce dont chacun a besoin :

| Prestataire | Finalité |
| --- | --- |
| Lemon Squeezy (et Paddle pendant la transition) | Paiements, taxes, factures, remboursements |
| Vercel | Hébergement du site, statistiques respectueuses de la vie privée et mesure des performances |
| Railway | Hébergement de l'API DotSuite et de sa base de données PostgreSQL |
| Cloudflare | Stockage des médias (R2), réception des e-mails envoyés aux adresses @dotsuite.dev |
| Resend | Envoi des e-mails de compte et de service |
| Google, GitHub | Connexion, si vous les choisissez |
| Plateformes sociales que vous connectez (X, LinkedIn et autres) | Publication des posts que vous nous demandez de publier |

Nous ne vendons pas vos données personnelles et ne les utilisons pas à des fins publicitaires.

## 5. E-mails

Nous envoyons les e-mails via Resend et ne suivons ni les ouvertures ni les clics :

| E-mail | Expéditeur | Contenu |
| --- | --- | --- |
| E-mails de compte : vérification, réinitialisation du mot de passe, bienvenue, avis de sécurité et de facturation | support@dotsuite.dev | Le message lui-même |
| Alertes de publications planifiées en échec (DotShare) | alerts@dotsuite.dev | Les 80 premiers caractères du texte sans les liens, les plateformes en échec et la raison. Jamais de médias, de liens ni d'identifiants. 5 au maximum par jour et par utilisateur. |

Pour les e-mails de compte, nous conservons un bref journal de distribution : le type, la langue et l'heure, la réussite de l'envoi, le résultat signalé ensuite par Resend (distribué, retardé, rejeté ou marqué comme spam, sans les adresses e-mail dans le motif de rejet), et à la place de votre adresse une empreinte à sens unique de celle-ci avec son domaine. Ces journaux sont supprimés après 90 jours, ou plus tôt si vous supprimez votre compte. Les alertes de publications en échec sont notées sur la publication elle-même, sans journal séparé. Resend conserve ses propres journaux de distribution selon sa politique de confidentialité.

## 6. Durée de conservation

- **Supprimé immédiatement lorsque vous supprimez votre compte :** votre profil, les comptes sociaux connectés et leurs jetons, les publications planifiées et leurs images, les médias téléversés, les clés API, les activations et compteurs d'utilisation DotScramble, les relevés du budget X de DotShare, votre forfait et votre historique de facturation chez DotSuite, et les journaux de distribution des e-mails.
- **Conservé après suppression :** les journaux d'audit de sécurité, les demandes de remboursement et les enregistrements de bannissement de comptes, pendant 2 ans, pour protéger le service et traiter les litiges.
- **Conservé par le prestataire de paiement :** les factures et enregistrements de transactions, que Lemon Squeezy ou Paddle conserve en tant que Merchant of Record pendant la durée exigée par le droit fiscal.
- **Journaux de distribution des e-mails :** 90 jours.

## 7. Sécurité

Les identifiants et jetons stockés sont chiffrés avec AES-256-GCM. L'accès aux données clients est limité à l'équipe DotSuite qui s'occupe de votre compte.

## 8. Vos droits

Vous pouvez accéder à vos données personnelles, les rectifier, les exporter ou les supprimer, vous opposer à leur utilisation ou la limiter, et retirer votre consentement lorsque nous nous fondons sur celui-ci. Corrigez vos informations dans Tableau de bord → Profil, supprimez votre compte dans Tableau de bord → Paramètres, et écrivez à support@dotsuite.dev pour obtenir une copie de vos données ou pour toute autre demande ; nous répondons sous 30 jours. Vous pouvez aussi porter plainte auprès de l'autorité de protection des données de votre pays.

## 9. Transferts internationaux

Nos prestataires peuvent traiter des données hors de votre pays. Lorsque la loi l'exige, les transferts s'appuient sur des garanties appropriées, comme les clauses contractuelles types.

## 10. Politiques de confidentialité des produits

DotShare, DotGhostBoard, dotglide, DotReminder, DotShredzilla et DotZizo ont leur propre politique de confidentialité avec des détails propres au produit, liée ci-dessous.

## 11. Modifications et contact

Nous publions la date de chaque version et annonçons les modifications importantes au moins 14 jours à l'avance. Questions : [support@dotsuite.dev](mailto:support@dotsuite.dev).
`,
  },
};

export default fr;
