# Rotation bar

Application web autonome de gestion et d'équilibrage des rotations pour une équipe de bar et restaurant.

## Caractéristiques principales
- **100 % locale dans le navigateur** : aucune base de données externe requise. Les données et réglages sont enregistrés localement sur votre appareil (`localStorage`).
- **Confidentialité stricte** : livrée uniquement avec des **prénoms fictifs de démonstration**. Lors d'un import Excel, les noms de famille sont retirés automatiquement.
- **4 onglets clairs** :
  - **Rotation** : grille interactive sur place (1 à 8 semaines, 4 à 7 jours), échanges en 1 clic, appel malade de 15 h (`MAL30`), quart coupé (`COUPÉ`), doublure (`DBL`), verrous manuels (`Fixé`) et impression paysage.
  - **Équité** : écart maximal visible en 5 secondes, barres proportionnelles par section (*Bar central*, *Chariot*, *Altitude*), explication prête à montrer à chaque employé et 4 points de vigilance.
  - **À confirmer** : lecture locale des fichiers Excel `.xlsx` / CSV, copier-coller ou aperçu PDF avec lignes incertaines signalées en orange avant application, et 8 questions terrain reliées aux règles.
  - **Réglages SDO** : passage entre horaire régulier (4 jours) et haute saison (7 jours), nombre de postes par journée, équipe, qualifications par section, mode des doubles emplois (`DE`) et choix de la méthode de rotation.

## Utilisation rapide
- Ouvrez `index.html` directement dans votre navigateur (ordinateur ou téléphone), ou accédez à la version publiée en ligne.
- L'application fonctionne également hors-ligne une fois chargée.
