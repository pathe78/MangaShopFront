const container = document.getElementById('produitContainer');
const template = document.getElementById('produitTemplate');
const heroSerieTitle = document.getElementById('heroSerieTitle');
const params = new URLSearchParams(window.location.search);
const serie = params.get('serie');
const id = params.get('id');

function renderMessage(text) {
    container.innerHTML = `<div class="alert alert-info">${text}</div>`;
}

function setHeroTitle(text) {
    if (heroSerieTitle) {
        heroSerieTitle.textContent = text;
    }
}

function renderManga(manga) {
    const clone = document.importNode(template.content, true);
    clone.querySelector('.produit-image').src = manga.image && manga.image.startsWith('http') ? manga.image : 'images/' + manga.image;
    clone.querySelector('.produit-image').alt = manga.titre;
    clone.querySelector('.produit-title').textContent = manga.titre;
    clone.querySelector('.produit-auteur').textContent = manga.serie ? manga.serie.auteur : 'Inconnu';
    clone.querySelector('.produit-serie').textContent = manga.serie ? manga.serie.nom : 'Inconnu';
    clone.querySelector('.produit-volume').textContent = manga.volume || '-';
    clone.querySelector('.produit-prix').textContent = manga.prix || '0';
    clone.querySelector('.produit-stock').textContent = manga.stock ?? 'N/A';
    clone.querySelector('.produit-add-btn').addEventListener('click', () => {
        ajouterAuPanier({
            id: manga.id,
            titre: manga.titre,
            prix: manga.prix,
            image: manga.image,
            quantite: 1
        });
    });

    if (manga.serie && manga.serie.nom) {
        setHeroTitle(manga.serie.nom);
    }

    container.appendChild(clone);
}

// Chargement depuis l'API
fetch(`${API_URL}/api/mangas`)
    .then(response => response.json())
    .then(data => {
        container.innerHTML = '';

        if (serie) {
            const serieNorm = serie.toLowerCase();
            const tomes = data.filter(m => m.serie && m.serie.nom.toLowerCase() === serieNorm);

            if (!tomes.length) {
                renderMessage(`Aucun tome trouvé pour la série « ${serie} ».`);
                return;
            }

            //const header = document.createElement('h2');
            //header.textContent = `Tomes de la série : ${serie}`;
            //container.appendChild(header);

            tomes.forEach(renderManga);
            return;
        }

        if (id) {
            const manga = data.find(m => String(m.id) === String(id));

            if (!manga) {
                renderMessage(`Manga introuvable pour l'ID ${id}.`);
                return;
            }

            renderManga(manga);
            return;
        }

        renderMessage('Aucun paramètre (serie ou id) fourni dans l\'URL.');
    })
    .catch(error => {
        console.error('Erreur lors du chargement des données produit :', error);
        renderMessage('Impossible de charger les données du catalogue.');
    });