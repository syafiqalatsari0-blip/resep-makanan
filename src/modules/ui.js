// Fungsi untuk membuat card resep
export const createMealCard = (meal) => {
    const { idMeal, strMeal, strMealThumb } = meal;
    
    const card = document.createElement('div');
    card.className = 'col-md-4 mb-4';
    card.innerHTML = `
        <div class="card h-100">
            <img src="${strMealThumb}" class="card-img-top" alt="${strMeal}">
            <div class="card-body">
                <h5 class="card-title">${strMeal}</h5>
                <a href="detail.html?id=${idMeal}" class="btn btn-primary">Lihat Resep</a>
            </div>
        </div>
    `;
    
    return card;
};

// Fungsi untuk membuat tombol kategori
export const createCategoryButton = (category) => {
    const { strCategory } = category;
    
    const button = document.createElement('button');
    button.className = 'btn btn-outline-secondary';
    button.textContent = strCategory;
    button.dataset.category = strCategory;
    
    return button;
};

// Fungsi untuk menampilkan detail resep
export const renderMealDetail = (meal) => {
    const container = document.getElementById('meal-detail-container');
    
    // Ekstrak bahan-bahan
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        
        if (ingredient && ingredient.trim() !== '') {
            ingredients.push(`${measure} ${ingredient}`);
        }
    }
    
    container.innerHTML = `
        <div class="card">
            <div class="row g-0">
                <div class="col-md-5">
                    <img src="${meal.strMealThumb}" class="img-fluid rounded-start h-100" alt="${meal.strMeal}">
                </div>
                <div class="col-md-7">
                    <div class="card-body">
                        <h2 class="card-title">${meal.strMeal}</h2>
                        <p class="card-text"><strong>Kategori:</strong> ${meal.strCategory}</p>
                        <p class="card-text"><strong>Asal:</strong> ${meal.strArea}</p>
                        
                        <h4>Bahan-bahan:</h4>
                        <ul>
                            ${ingredients.map(ing => `<li>${ing}</li>`).join('')}
                        </ul>
                        
                        <h4>Cara Memasak:</h4>
                        <p>${meal.strInstructions}</p>
                        
                        ${meal.strYoutube ? `
                            <div class="mt-3">
                                <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">
                                    <i class="bi bi-youtube"></i> Video Tutorial
                                </a>
                            </div>
                        ` : ''}
                        
                        <div class="mt-3">
                            <button class="btn btn-success" id="favorite-btn">
                                <i class="bi bi-heart"></i> Tambah ke Favorit
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Tambahkan event listener untuk tombol favorit
    const favoriteBtn = document.getElementById('favorite-btn');
    favoriteBtn.addEventListener('click', () => {
        // Simpan ke localStorage
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        
        // Cek apakah resep sudah ada di favorit
        const existingIndex = favorites.findIndex(fav => fav.idMeal === meal.idMeal);
        
        if (existingIndex === -1) {
            // Tambahkan ke favorit
            favorites.push(meal);
            localStorage.setItem('favorites', JSON.stringify(favorites));
            
            // Update tampilan tombol
            favoriteBtn.innerHTML = '<i class="bi bi-heart-fill"></i> Favorit';
            favoriteBtn.classList.remove('btn-success');
            favoriteBtn.classList.add('btn-danger');
            
            // Tampilkan notifikasi
            showNotification('Resep ditambahkan ke favorit!');
        } else {
            // Hapus dari favorit
            favorites.splice(existingIndex, 1);
            localStorage.setItem('favorites', JSON.stringify(favorites));
            
            // Update tampilan tombol
            favoriteBtn.innerHTML = '<i class="bi bi-heart"></i> Tambah ke Favorit';
            favoriteBtn.classList.remove('btn-danger');
            favoriteBtn.classList.add('btn-success');
            
            // Tampilkan notifikasi
            showNotification('Resep dihapus dari favorit!');
        }
    });
    
    // Cek apakah resep sudah di favorit
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const isFavorite = favorites.some(fav => fav.idMeal === meal.idMeal);
    
    if (isFavorite) {
        favoriteBtn.innerHTML = '<i class="bi bi-heart-fill"></i> Favorit';
        favoriteBtn.classList.remove('btn-success');
        favoriteBtn.classList.add('btn-danger');
    }
};

// Fungsi untuk menampilkan notifikasi
export const showNotification = (message) => {
    const notification = document.createElement('div');
    notification.className = 'position-fixed top-0 end-0 p-3';
    notification.style.zIndex = '11';
    notification.innerHTML = `
        <div class="toast show" role="alert">
            <div class="toast-header">
                <strong class="me-auto">Notifikasi</strong>
                <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">
                ${message}
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Hapus notifikasi setelah 3 detik
    setTimeout(() => {
        notification.remove();
    }, 3000);
};

// Fungsi untuk menampilkan pesan error
export const showError = (message) => {
    const container = document.getElementById('meals-container') || document.getElementById('meal-detail-container');
    container.innerHTML = `
        <div class="col-12">
            <div class="alert alert-danger" role="alert">
                ${message}
            </div>
        </div>
    `;
};