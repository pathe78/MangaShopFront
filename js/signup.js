// Gestion de l'inscription
console.log('Signup script loaded - START');

function initSignup() {
    console.log('Signup init called');
    const signupForm = document.getElementById('signupForm');
    const messageDiv = document.getElementById('messageSignup');
    const signupNom = document.getElementById('signupNom');
    const signupEmail = document.getElementById('signupEmail');
    const signupPassword = document.getElementById('signupPassword');

    console.log('Form found:', signupForm);

    if (!signupForm) return;

    signupForm.addEventListener('submit', async function(e) {
        console.log('Form submitted');
        e.preventDefault();

        const nom = signupNom.value.trim();
        const email = signupEmail.value.trim();
        const password = signupPassword.value.trim();

        // Validation basique
        if (!nom || !email || !password) {
            messageDiv.innerHTML = '<div class="alert alert-danger">Veuillez remplir tous les champs</div>';
            return;
        }

        if (password.length < 8) {
            messageDiv.innerHTML = '<div class="alert alert-danger">Le mot de passe doit contenir au moins 8 caractères</div>';
            return;
        }

        // Validation email simple
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            messageDiv.innerHTML = '<div class="alert alert-danger">Veuillez entrer une adresse email valide</div>';
            return;
        }

        // Appel à la fonction d'inscription
        const result = await inscription(nom, email, password);

        if (result.success) {
            messageDiv.innerHTML = `<div class="alert alert-success">${result.message}</div>`;
            setTimeout(() => {
                window.location.href = '/';
            }, 1500);
        } else {
            messageDiv.innerHTML = `<div class="alert alert-danger">${result.message}</div>`;
            signupEmail.classList.add('is-invalid');

            // Réinitialiser après 2 secondes
            setTimeout(() => {
                signupEmail.classList.remove('is-invalid');
            }, 2000);
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSignup);
} else {
    initSignup();
}

