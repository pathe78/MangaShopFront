
console.log('Signin script loaded - START');

function initSignin() {
    console.log('Signin init called');
    console.log('connexion function available:', typeof connexion);
    const signinForm = document.getElementById('signinForm');
    const messageDiv = document.getElementById('messageSignin');
    const signinEmail = document.getElementById('signinEmail');
    const signinPassword = document.getElementById('signinPassword');

    console.log('Form found:', signinForm);

    if (!signinForm) return;

    signinForm.addEventListener('submit', async function(e) {
        console.log('Form submitted');
        e.preventDefault();

        const email = signinEmail.value.trim();
        const password = signinPassword.value.trim();

        console.log('Email:', email, 'Password:', password);

        
        if (!email || !password) {
            messageDiv.innerHTML = '<div class="alert alert-danger">Veuillez remplir tous les champs</div>';
            return;
        }

        
        console.log('Calling connexion function');
        const result = await connexion(email, password);
        console.log('Connexion result:', result);

        if (result.success) {
            messageDiv.innerHTML = `<div class="alert alert-success">${result.message}</div>`;
            setTimeout(() => {
                window.location.href = '/';
            }, 1500);
        } else {
            messageDiv.innerHTML = `<div class="alert alert-danger">${result.message}</div>`;
            signinEmail.classList.add('is-invalid');
            signinPassword.classList.add('is-invalid');

            // Réinitialiser après 2 secondes
            setTimeout(() => {
                signinEmail.classList.remove('is-invalid');
                signinPassword.classList.remove('is-invalid');
            }, 2000);
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSignin);
} else {
    initSignin();
}

