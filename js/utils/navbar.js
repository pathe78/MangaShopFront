
async function updateCartBadge() {
    const badge = document.getElementById('cartCountBadge');
    if (!badge) return;

    if (!getToken()) {
        badge.style.display = 'none';
        return;
    }

    try {
        const panier = await getPanier();
        const count = panier.reduce((total, item) => total + item.quantite, 0);
        if (count > 0) {
            badge.textContent = count;
            badge.style.display = 'inline-block';
        } else {
            badge.style.display = 'none';
        }
    } catch (e) {
        badge.style.display = 'none';
    }
}

function updateNavbar() {
    const user = getUtilisateurConnecte();
    const navList = document.querySelector('.navbar-nav');
    
    if (!navList) return;

    updateCartBadge();
    
    const monCompteLink = navList.querySelector('a[href="/moncompte"]');
    const connexionLink = navList.querySelector('a[href="/signin"]');
    
    
    const connexionLi = connexionLink?.parentElement;
    
    if (user) {
        if (monCompteLink) {
            monCompteLink.textContent = `Mon compte (${user.nom})`;
        }
        
        if (connexionLi) {
            connexionLi.innerHTML = `<a class="nav-link" href="#" id="deconnexionLink">Déconnexion</a>`;
            
            const deconnexionLink = connexionLi.querySelector('#deconnexionLink');
            deconnexionLink.addEventListener('click', (e) => {
                e.preventDefault();
                deconnecter();
                window.location.href = '/#/';
            });
        }
    } else {
        if (monCompteLink) {
            monCompteLink.textContent = `Mon compte (${user.email})`;
        }
        
        if (connexionLink) {
            connexionLink.href = '/signin';
            connexionLink.textContent = 'Connexion';
        }
    }
}

document.addEventListener('DOMContentLoaded', updateNavbar);
window.addEventListener('hashchange', updateNavbar);

window.addEventListener('storage', updateNavbar);
