# À faire / à suivre

## Avant la mise en ligne

- [x] **Mentions légales** : statut, adresse du siège, SIRET, téléphone et n° de TVA remplis.
- [x] **Adresse** : siège du 52 rue du Commerce retenu pour les mentions légales.
- [ ] **Politique de livraison** : texte prêt à coller dans `politique-expedition.md`, à enregistrer dans l’admin
      Shopify (Paramètres → Politiques → Politique d’expédition). Le lien « Shipping » apparaît automatiquement dans
      le footer dès qu’elle est remplie (cache d’environ 1 h).
- [ ] **Tarifs d’expédition dans Shopify** (Paramètres → Expédition et livraison) : zone « Europe » à 5 €, reste du
      monde à 20 €, pas de livraison offerte à partir d’un montant. Sinon le checkout contredira le site.
- [ ] **Adresse de la boutique Shopify** : elle contient encore « 1 Rue des Sables » ; Charlotte expédie du 52 rue du
      Commerce. À corriger dans Paramètres → Détails de la boutique (adresse de l’expéditeur et des factures).
- [ ] **Politique de confidentialité Shopify** : le modèle n’a jamais été complété. Elle affiche encore
      « 1 Rue des Sables, 58200 Cosne-Cours-sur-Loire, Frankrijk », « [email address] » et « [DATE] ». Remplacer par
      le 52 rue du Commerce, charlottesteenhuis@hotmail.com et la date de mise à jour.

## En dernier : domaine et compte client (à faire ensemble)

- [x] **SITE_URL** : `SITE_URL=https://cremedelapeche.shop` dans les variables Production de Vercel.
- [x] **Bascule du domaine** (27/11/2026 : `@` en A vers Vercel, AAAA Shopify supprimé, `www` en CNAME Vercel avec redirection 308, `checkout.cremedelapeche.shop` domaine principal Shopify) : faire pointer `cremedelapeche.shop` vers Vercel (le site Next). Côté Shopify, ajouter
      un sous-domaine (ex. `checkout.cremedelapeche.shop`) et le définir comme domaine principal : sinon l’URL de
      checkout renvoyée par Shopify pointera vers le site Next et le paiement cassera. Tester un checkout complet après.
- [x] **Lien « Account »** : pointe vers `https://shopify.com/52299661499/account` (`lib/shopify/account-url.ts`),
      qui reste valable après la bascule. Juste vérifier qu'il marche une fois le domaine basculé.
- [ ] **Google Search Console** (compte Google de la cliente) :
      1. Vérifier si une propriété existe déjà (ancienne boutique Shopify).
      2. Sinon, ajouter une propriété « Domaine » `cremedelapeche.shop` et coller l’enregistrement TXT fourni par
         Google dans les DNS Shopify (peut être fait dès maintenant, sans impact sur le site ni les mails).
      3. Après la bascule du domaine : menu Sitemaps → envoyer `sitemap.xml`.
      4. Demander à la cliente de m’ajouter dans Paramètres → Utilisateurs et autorisations (accès « Total »).

## À voir avec la cliente

- [x] **Marques déposées** (Bugs Bunny, Ariel, Black Panther) : signalé. La cliente vendait déjà ces pièces avant la
      refonte ; décision qui lui revient.
- [x] « Bon à petit » : nom volontaire, on garde.
- [x] **Livraison** (réponses reçues le 26/12/2026) : expédition sous environ 7 jours, environ 7 jours de production
      pour les vêtements imprimés à la demande, 5 € pour l’Europe et 20 € pour tous les autres pays, pas de franchise
      de port, douane à la charge du client, originaux et tirages emballés par elle, vêtements en sachet plastique,
      colis perdu ou abîmé remboursé ou remplacé.
- [x] **Numéro de suivi** : systématique, confirmé le 26/12/2026 (« Oui ils reçoivent un numéro de suivi »). Annoncé
      dans la FAQ, sur la fiche produit et dans la politique d’expédition. Le transporteur, lui, dépend toujours de la
      destination : ne le nommer nulle part.
- [x] **Arbitrages validés par elle** le 26/12/2026, après avoir été tranchés par défaut faute de réponse :
      - *Périmètre du tarif à 5 €* : l’Union européenne seule. Le Royaume-Uni et la Suisse passent à 20 €, ce qui fait
        coïncider la frontière du tarif avec celle de la douane.
      - *Délai des vêtements* : « environ deux semaines avant l’envoi », la lecture la plus prudente des 7 jours de
        production qui s’ajoutent aux 7 jours d’expédition. Si la production est plus rapide en vrai, raccourcir.
      - *Colis abîmé* : à signaler sous 14 jours après réception. *Colis non arrivé* : sous 30 jours après l’envoi.
        Formulé comme une demande, suivie de « This does not affect the rights you have under the law » : réduire la
        garantie légale de conformité serait illicite en vente aux particuliers, un délai sec serait donc inopposable.
- [ ] **Prestataire d’impression** : Textildruck Europa n’a pas été confirmé explicitement. Rien dans le site ne le
      nomme, c’est sans conséquence tant qu’on n’en parle pas.

## Catalogue Shopify (vérifié le 18/11/2026, 309 produits)

- [ ] **Handles décalés (optionnel, cosmétique)** : environ 110 tirages ont un numéro d'URL décalé par rapport au titre
      (ex. `n-125` → « N°121 », de `n-9` → « N°8 » jusqu'à `n-125`). Sans impact pour les clients ; à laisser tel quel,
      les URL sont déjà connues de Google.
- [ ] **Handles trompeurs (optionnel)** : URL qui portent le nom d'un autre produit :
      `marylin-monroe-1` (« Cindrella »), `cindrella-kopie` (« Mona Lisa x Boobs »), `marylin-monroe-3`
      (« Warrior with tattoos »), `travis-barker-tee-1` (« Grateful tee »), `copy-of-hoodie-x-marylin-monroe`
      (« Hoodie x Mac Miller »), `copy-of-oversized-rihanna-hoodie` (« Oversized hoodie looneytunes »),
      `copy-of-oversize-hoodie-n-52` (« Oversized hoodie x Angel »). Si renommés dans Shopify, ajouter la redirection
      de l'ancienne URL dans `next.config.ts`.
- [x] Handle du hoodie N°51 renommé en `oversized-hoodie-n-51` (redirection dans `next.config.ts`).
- [x] **Photos** : résolution correcte (2048 px et plus pour vêtements et tirages, environ 1170 px pour les originaux).
      Seule `cindrella-3` est faible (793 px).

## Mis de côté

- [ ] **TVA à confirmer** : le n° FR06903155455 vient de Pappers, qui le calcule à partir du SIREN. Faire confirmer à
      la cliente qu'elle est bien assujettie à la TVA ; si elle est en franchise, remplacer par
      « VAT not applicable, art. 293 B of the French CGI ».
- [ ] **Médiateur de la consommation** (obligatoire pour la vente aux particuliers) : la cliente n'en a pas encore.
      Une fois inscrite, renseigner `mediator` dans `app/legal-notice/page.tsx` : la section s'affichera toute seule.
