


async function getPanier() {
    try {
        const response = await fetch(`${API_URL}/api/panier`, {
            headers: { 'Authorization': `Bearer ${getToken()}` }
        });
        return await response.json();
    } catch (error) {
        console.error('Erreur récupération panier:', error);
        return [];
    }
}

async function ajouterAuPanier(produit) {
    if (!getToken()) {
        window.location.href = '/signin';
        return;
    }
    try {
        await fetch(`${API_URL}/api/panier`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getToken()}`
            },
            body: JSON.stringify({
                manga_id: produit.id,
                quantite: produit.quantite || 1
            })
        });

        // Redirige vers le panier
        window.location.href = '/panier';

    } catch (error) {
        console.error('Erreur ajout panier:', error);
    }
}

async function supprimerDuPanier(itemId) {
    try {
        await fetch(`${API_URL}/api/panier/${itemId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${getToken()}` }
        });
    } catch (error) {
        console.error('Erreur suppression panier:', error);
    }
}

async function modifierQuantite(itemId, quantite) {
    try {
        if (quantite <= 0) {
            return await supprimerDuPanier(itemId);
        }
        await fetch(`${API_URL}/api/panier/${itemId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getToken()}`
            },
            body: JSON.stringify({ quantite })
        });
    } catch (error) {
        console.error('Erreur modification quantite:', error);
    }
}

async function calculerTotal(panier) {
    return panier.reduce((total, item) => {
        return total + (parseFloat(item.manga.prix) * item.quantite);
    }, 0).toFixed(2);
}