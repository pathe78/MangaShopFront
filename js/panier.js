async function afficherPanier() {
    const panierItemsContainer = document.querySelector('.panier-items-container');
    const totalElement = document.querySelector('.total');
    const emptyMessage = document.querySelector('.empty-panier-message');

    if (!panierItemsContainer) return;

    panierItemsContainer.innerHTML = '';

    const panier = await getPanier();

    if (!panier || panier.length === 0) {
        emptyMessage.style.display = 'block';
        if (totalElement) {
            totalElement.innerHTML = '<span>Total : 0,00 €</span>';
        }
        return;
    }

    emptyMessage.style.display = 'none';

    panier.forEach(item => {
        const sousTotal = (parseFloat(item.manga.prix) * item.quantite).toFixed(2);

        const panierItem = document.createElement('div');
        panierItem.className = 'panier-item';
        panierItem.innerHTML = `
            <div class="item-info">
                <span class="p-2 text-accent item-title">${item.manga.titre}</span>
                <span class="p-2 text-primary item-price">${item.manga.prix} €</span>
            </div>
            <div class="item-controls">
                <label for="qty-${item.id}">Quantité :</label>
                <input type="number" id="qty-${item.id}" class="quantity-input" value="${item.quantite}" min="1" data-item-id="${item.id}">
                <span class="item-subtotal">${sousTotal} €</span>
                <button class="btn btn-danger btn-sm delete-btn" data-item-id="${item.id}">Supprimer</button>
            </div>
        `;

        panierItemsContainer.appendChild(panierItem);

        const qtyInput = panierItem.querySelector('.quantity-input');
        qtyInput.addEventListener('change', async function() {
            const newQuantite = parseInt(this.value);
            await modifierQuantite(item.id, newQuantite);
            afficherPanier();
        });

        const deleteBtn = panierItem.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', async function() {
            await supprimerDuPanier(item.id);
            afficherPanier();
        });
    });

    if (totalElement) {
        const total = await calculerTotal(panier);
        totalElement.innerHTML = `<span>Total : ${total} €</span>`;
    }
}

async function initPanier() {
    if (document.querySelector('.panier-items-container')) {
        await afficherPanier();
    }
}

initPanier();