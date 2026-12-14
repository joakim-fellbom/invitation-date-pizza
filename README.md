# Invitation date pizza

Site mobile en une page, avec API serverless Vercel pour envoyer la commande via Resend.

## Déploiement (Vercel + Resend)

1. Crée un compte sur https://vercel.com et importe ce dossier (ou le dépôt GitHub contenant ces fichiers).
2. Crée un compte sur https://resend.com et récupère une clé API.
3. Dans Vercel > Project > Settings > Environment Variables, ajoute :
   - `RESEND_API_KEY` = ta clé Resend
   - `EMAIL_FROM` = une adresse expéditrice vérifiée dans Resend (facultatif ; sinon l'adresse de test Resend est utilisée).
4. Redéploie le projet.
5. Teste une commande. Les emails sont envoyés à joakimfellbom@gmail.com avec shainez.sellami@icloud.com en copie.

## Important pour Resend
Pour envoyer depuis une adresse personnalisée, Resend demande de vérifier un domaine. Son adresse de test peut être limitée aux destinataires autorisés par ton compte. Vérifie la configuration et fais un essai avant le jour J.

## QR code
Une fois le site déployé, crée le QR code à partir de son URL publique (par exemple avec un générateur QR). Le QR code ne peut être définitif avant d'avoir l'URL de déploiement.

## Détails
- Date affichée : mercredi 16 décembre 2026 à 19h.
- Adresse incluse dans l'email : 41 cours de Vincennes, Paris.
- Toutes les viandes proposées sont explicitement indiquées halal ; aucun porc.
- Le site n'enregistre pas les sélections : il envoie la commande par email.
