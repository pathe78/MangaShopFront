import Route from "./Route.js";

//Définir ici vos routes
export const allRoutes = [
    new Route("/", "Accueil", "/pages/home.html"),
    new Route("/catalogue", "Catalogue", "/pages/catalogue.html", "js/catalogue.js", "js/catalogue.json"),
    new Route("/panier", "Panier", "/pages/panier.html", "js/panier.js"),
    new Route("/produit", "Sélection", "/pages/produit.html", "js/produit.js", "js/catalogue.json"),
    new Route("/signup", "Inscription", "/pages/signup.html", "js/signup.js"),
    new Route("/signin", "Connexion", "/pages/signin.html", "js/signin.js"),
    new Route("/moncompte", "Mon Compte", "/pages/moncompte.html", "js/moncompte.js"),];

//Le titre s'affiche comme ceci : Route.titre - websitename
export const websiteName = "MangaShop";