# Tickethack — Frontend

Site web **Tickethack**, une application de réservation de billets de train : rechercher un trajet, l'ajouter au panier, l'acheter et retrouver ses réservations.

Ce dépôt contient uniquement le client web, écrit en HTML, CSS et JavaScript vanilla, sans framework. Il consomme l'API REST du dépôt `tickethack-backend`, déployée sur Vercel.

**Démo :** [tickethack-frontend-opal-zeta.vercel.app](https://tickethack-frontend-opal-zeta.vercel.app)

## Stack technique

| Rôle        | Techno                                   |
| ----------- | ---------------------------------------- |
| Structure   | HTML5                                    |
| Styles      | CSS3 (Grid, Flexbox), une feuille par page |
| Scripts     | JavaScript vanilla, `fetch`              |
| Typographie | Raleway (Google Fonts)                   |
| Déploiement | Vercel (site statique)                   |

## Lancer le projet

Aucune installation ni build : ce sont des fichiers statiques. Il suffit de servir le dossier, par exemple :

```bash
npx serve .
```

Le site appelle l'API de production. Pour travailler contre un backend local, remplacer l'URL `https://tickethack-backend-ebon.vercel.app` par `http://localhost:3000` dans les trois fichiers JavaScript.

## Pages

| Page                             | Script                       | Rôle                                                  |
| -------------------------------- | ---------------------------- | ----------------------------------------------------- |
| [index.html](index.html)         | [index.js](index.js)         | Recherche d'un trajet et ajout au panier              |
| [cart.html](cart.html)           | [cart.js](cart.js)           | Panier : liste, total, suppression, achat             |
| [bookings.html](bookings.html)   | [bookings.js](bookings.js)   | Réservations, avec le temps restant avant le départ   |

Chaque page a sa propre feuille de style ([index.css](index.css), [cart.css](cart.css), [booking.css](booking.css)) et un en-tête commun avec les liens vers le panier et les réservations.

## Parcours

**Recherche** ([index.js](index.js)) — la date du jour est proposée par défaut, et le calendrier refuse les dates passées. La date est calculée en heure locale : `toISOString()` donnerait la date UTC, c'est-à-dire la veille juste après minuit. Les villes sont suggérées par une `datalist` (Paris, Lyon, Marseille, Bruxelles). Les résultats s'affichent dans la carte de droite ; si la liste dépasse la hauteur de la carte, elle défile depuis le premier trajet.

**Ajout au panier** — chaque bouton *Book* porte l'identifiant de l'horaire. Le site envoie cet identifiant et la date recherchée ; le serveur recalcule l'heure et le prix. En cas de refus (trajet parti entre-temps), le message d'erreur est affiché.

**Panier** ([cart.js](cart.js)) — liste des trajets avec date, heure et prix, total mis à jour à chaque suppression. Le bouton *Purchase* achète chaque trajet puis ouvre la page des réservations, **une fois tous les achats enregistrés** (`Promise.allSettled`), pour que la page suivante soit complète.

**Réservations** ([bookings.js](bookings.js)) — chaque trajet affiche « Departure in X hours » ou « Previous travel » s'il est passé.

## Appels à l'API

| Page / action      | Appel                                      |
| ------------------ | ------------------------------------------ |
| Recherche          | `POST /trips/search`                       |
| Bouton *Book*      | `POST /cart`                               |
| Page panier        | `GET /cart`, `DELETE /cart/:id`            |
| Bouton *Purchase*  | `POST /bookings/:id` (un appel par trajet) |
| Page réservations  | `GET /bookings`                            |

Les heures sont formatées par le serveur à l'heure de Paris : le site les affiche telles quelles, quel que soit le fuseau du visiteur.

## Design

| Couleur                          | Valeur              |
| -------------------------------- | ------------------- |
| Vert d'accentuation (boutons)    | `#479A85`           |
| Fond des cartes                  | `#FEFEFE`           |
| Fond des champs                  | `#EFF1F1`           |
| Fond d'une ligne de trajet       | `#F5EEEE`           |
| Texte                            | `#6C6564`           |
| Bandeau du total (panier)        | `rgb(12, 0, 65)`    |

La page d'accueil utilise une photo plein écran avec un léger dégradé sombre en haut, pour que le titre blanc reste lisible sur le ciel.

## Déploiement

Le site est déployé sur Vercel comme site statique, avec un déploiement à chaque push. Aucune variable d'environnement n'est nécessaire.

## Limites connues

- L'URL de l'API est écrite en dur dans chaque script plutôt que centralisée.
- Le HTML des résultats est construit par concaténation (`innerHTML`). Les données viennent de l'API du projet, mais une construction par `createElement` serait plus sûre.
- Il n'y a pas de comptes utilisateurs : panier et réservations sont communs à tous les visiteurs.
- L'interface est en anglais.

## Ce que ce projet m'a appris

- Construire une application multipage sans framework, avec le DOM et `fetch`.
- Mettre en page avec CSS Grid et Flexbox.
- Enchaîner des appels asynchrones et attendre leur fin avant de naviguer.
- Gérer les dates côté client sans tomber dans le piège du fuseau UTC.

## Auteur

Projet réalisé dans le cadre de la formation La Capsule en avril 2025, puis repris en décembre 2026 — Claire Mauguéret.

## Licence

Ce projet est distribué sous licence MIT : voir le fichier [LICENSE](LICENSE).
