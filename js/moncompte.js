
document.addEventListener('DOMContentLoaded', function() {
    const user = getUtilisateurConnecte();
    const notConnected = document.getElementById('notConnected');
    const connectedContent = document.getElementById('connectedContent');
    const userPanelContent = document.getElementById('userPanelContent');
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const deconnexionBtn = document.getElementById('deconnexionBtn');
    const panierContent = document.getElementById('panierContent');
    
    if (!user) {
        // Utilisateur non connecté
        notConnected.style.display = 'block';
        connectedContent.style.display = 'none';
        userPanelContent.style.display = 'none';
    } else {
        // Utilisateur connecté
        notConnected.style.display = 'none';
        connectedContent.style.display = 'block';
        userPanelContent.style.display = 'block';
        
        userName.textContent = user.nom;
        userEmail.textContent = user.email;
        
        // Événement déconnexion
        deconnexionBtn.addEventListener('click', () => {
            deconnecter();
            window.location.href = '/#/';
        });
        
        // Afficher le panier
        afficherPanierCompte();
    }
    
    function afficherPanierCompte() {
        const panier = getPanier();
        
        if (panier.length === 0) {
            panierContent.innerHTML = '<p>Votre panier est vide</p>';
            return;
        }
        
        let html = '<table class="table"><thead><tr><th>Manga</th><th>Quantité</th><th>Prix unitaire</th><th>Sous-total</th><th>Action</th></tr></thead><tbody>';
        
        panier.forEach(produit => {
            const sousTotal = (parseFloat(produit.prix) * produit.quantite).toFixed(2);
            html += `
                <tr>
                    <td>${produit.title}</td>
                    <td>${produit.quantite}</td>
                    <td>${produit.prix} €</td>
                    <td>${sousTotal} €</td>
                    <td><button class="btn btn-danger btn-sm delete-btn" data-product-id="${produit.id}">Supprimer</button></td>
                </tr>
            `;
        });
        
        html += '</tbody></table>';
        html += `<h4>Total: ${calculerTotal()} €</h4>`;
        html += '<button class="btn btn-success mt-3">Procéder au paiement</button>';
        
        panierContent.innerHTML = html;
        
        // Ajouter les événements de suppression
        panierContent.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-product-id'));
                supprimerDuPanier(productId);
                afficherPanierCompte();
            });
        });
    }
});
