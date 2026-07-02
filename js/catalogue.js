const token = getToken();

// Chargement des séries depuis l'API
fetch(`${API_URL}/api/series`)
    .then(response => response.json())
    .then(data => {
        const catalogueContainer = document.getElementById('catalogueContainer');
        const template = document.getElementById('mangaTemplate');

        data.forEach(serie => {
            const serieElement = template.cloneNode(true);
            serieElement.style.display = '';
            serieElement.removeAttribute('id');

            const img = serieElement.querySelector('.imgManga');
            img.src = serie.image && serie.image.startsWith('http') ? serie.image : 'images/' + serie.image;
            img.alt = serie.nom;

            const link = serieElement.querySelector('.linkManga');
            link.textContent = serie.nom;
            link.href = '#';
            link.setAttribute('data-id', serie.id);

            // Clic sur la série  modal détail
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('mangaDetailLabel').textContent = serie.nom;
                document.getElementById('detailImage').src = serie.image && serie.image.startsWith('http') ? serie.image : 'images/' + serie.image;
                document.getElementById('detailAuteur').textContent = serie.auteur;
                document.getElementById('detailSerie').textContent = serie.nom;
                document.getElementById('detailVolume').textContent = '';
                document.getElementById('detailDescription').textContent = '';
                document.getElementById('detailPrix').textContent = '';

                const openSerieBtn = document.getElementById('openSerieBtn');
                openSerieBtn.onclick = () => {
                    window.location.href = '/produit?serie=' + encodeURIComponent(serie.nom.toLowerCase());
                };

                const modal = new bootstrap.Modal(document.getElementById('mangaDetailModal'));
                modal.show();
            });

            // Bouton supprimer
            const deleteBtn = serieElement.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', () => {
                document.getElementById('deleteTitre').textContent = serie.nom;
                document.getElementById('confirmDeleteBtn').onclick = () => {
                    fetch(`${API_URL}/api/series/${serie.id}`, {
                        method: 'DELETE',
                        headers: { 'Authorization': `Bearer ${token}` }
                    })
                    .then(() => location.reload())
                    .catch(error => console.error('Erreur suppression:', error));
                };
                const modal = new bootstrap.Modal(document.getElementById('SuppressionCatalogueModal'));
                modal.show();
            });

            // Bouton éditer
            const editBtn = serieElement.querySelector('.edit-btn');
            editBtn.addEventListener('click', () => {
                document.getElementById('editId').value = serie.id;
                document.getElementById('editTitre').value = serie.nom;
                document.getElementById('editImage').value = serie.image;
                const modal = new bootstrap.Modal(document.getElementById('EditerCatalogueModal'));
                modal.show();
            });

            catalogueContainer.appendChild(serieElement);
        });
    })
    .catch(error => console.error('Erreur lors du chargement des séries:', error));

// Ajouter une série
document.getElementById('addMangaBtn').addEventListener('click', () => {
    const data = {
        nom: document.getElementById('addTitre').value,
        image: document.getElementById('addImage').value,
        auteur: document.getElementById('addAuteur').value,
    };

    fetch(`${API_URL}/api/series`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    .then(() => location.reload())
    .catch(error => console.error('Erreur ajout série:', error));
});

// Modifier une série
document.getElementById('editMangaBtn').addEventListener('click', () => {
    const id = document.getElementById('editId').value;
    const data = {
        nom: document.getElementById('editTitre').value,
        image: document.getElementById('editImage').value,
    };

    fetch(`${API_URL}/api/series/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })
    .then(() => location.reload())
    .catch(error => console.error('Erreur modification série:', error));
});