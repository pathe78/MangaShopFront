
console.log('AuthManager script loaded');

const API_URL = 'http://127.0.0.1:8000';

function getUtilisateurConnecte() {
    const user = localStorage.getItem('utilisateurConnecte');
    return user ? JSON.parse(user) : null;
}

function saveUtilisateurConnecte(user) {
    localStorage.setItem('utilisateurConnecte', JSON.stringify(user));
}

function getToken() {
    return localStorage.getItem('jwt_token');
}

function deconnecter() {
    localStorage.removeItem('utilisateurConnecte');
    localStorage.removeItem('jwt_token');
    console.log('Utilisateur déconnecté');
}

async function connexion(email, password) {
    try {
        const response = await fetch(`${API_URL}/api/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                message: 'Email ou mot de passe incorrect'
            };
        }

        // Sauvegarde le token JWT
        localStorage.setItem('jwt_token', data.token);

        // Sauvegarde les infos utilisateur
        const userPayload = JSON.parse(atob(data.token.split('.')[1]));
        const userSafe = {
            email: userPayload.username,
            roles: userPayload.roles
        };
        saveUtilisateurConnecte(userSafe);

        return {
            success: true,
            message: 'Connexion réussie',
            user: userSafe
        };
    } catch (error) {
        console.error('Erreur lors de la connexion:', error);
        return {
            success: false,
            message: 'Erreur lors de la connexion'
        };
    }
}

async function inscription(prenom, nom, email, password) {
    try {
        const response = await fetch(`${API_URL}/api/registration`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prenom, nom, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                message: data.error || 'Erreur lors de l\'inscription'
            };
        }

        // Connecte automatiquement après inscription
        return await connexion(email, password);

    } catch (error) {
        console.error('Erreur lors de l\'inscription:', error);
        return {
            success: false,
            message: 'Erreur lors de l\'inscription'
        };
    }
}

function estConnecte() {
    return getUtilisateurConnecte() !== null && getToken() !== null;
}

function estAdmin() {
    const user = getUtilisateurConnecte();
    return user && user.roles && user.roles.includes('ROLE_ADMIN');
}

function getNomUtilisateur() {
    const user = getUtilisateurConnecte();
    return user ? user.email : 'Utilisateur';
}