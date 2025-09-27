import { searchMeals, getCategories, getMealsByCategory, getRandomMeal } from './modules/api.js';
import { createMealCard, createCategoryButton, renderMealDetail, showError, showNotification } from './modules/ui.js';
import { getFromLocalStorage, saveToLocalStorage, addToViewHistory } from './modules/storage.js';
import { debounce, getUrlParam, showLoading } from './modules/utils.js';

// DOM Elements
const mealsContainer = document.getElementById('meals-container');
const categoriesContainer = document.getElementById('categories-container');
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const favoritesLink = document.getElementById('favorites-link');

// Fungsi untuk menampilkan resep
const displayMeals = (meals) => {
    mealsContainer.innerHTML = '';
    
    if (!meals || meals.length === 0) {
        showError('Tidak ada resep yang ditemukan.');
        return;
    }
    
    meals.forEach(meal => {
        const card = createMealCard(meal);
        mealsContainer.appendChild(card);
    });
};

// Fungsi untuk menampilkan kategori
const displayCategories = async () => {
    try {
        const data = await getCategories();
        const categories = data.categories;
        
        categoriesContainer.innerHTML = '';
        
        categories.forEach(category => {
            const button = createCategoryButton(category);
            button.addEventListener('click', async () => {
                // Simpan kategori yang dipilih ke localStorage
                saveToLocalStorage('lastCategory', category.strCategory);
                
                // Tampilkan resep berdasarkan kategori
                await loadMealsByCategory(category.strCategory);
            });
            
            categoriesContainer.appendChild(button);
        });
    } catch (error) {
        console.error('Error loading categories:', error);
        showError('Gagal memuat kategori. Silakan coba lagi nanti.');
    }
};

// Fungsi untuk memuat resep berdasarkan kategori
const loadMealsByCategory = async (category) => {
    showLoading(mealsContainer);
    
    try {
        const data = await getMealsByCategory(category);
        const meals = data.meals;
        
        displayMeals(meals);
    } catch (error) {
        console.error('Error loading meals by category:', error);
        showError('Gagal memuat resep. Silakan coba lagi nanti.');
    }
};

// Fungsi untuk mencari resep
const searchForMeals = async () => {
    const query = searchInput.value.trim();
    
    if (!query) {
        showNotification('Masukkan kata kunci pencarian');
        return;
    }
    
    showLoading(mealsContainer);
    
    try {
        const data = await searchMeals(query);
        const meals = data.meals;
        
        displayMeals(meals);
    } catch (error) {
        console.error('Error searching meals:', error);
        showError('Gagal mencari resep. Silakan coba lagi nanti.');
    }
};

// Fungsi untuk memuat resep acak
const loadRandomMeals = async () => {
    showLoading(mealsContainer);
    
    try {
        // Ambil 6 resep acak
        const promises = Array(6).fill().map(() => getRandomMeal());
        const results = await Promise.all(promises);
        
        const meals = results.map(result => result.meals[0]).filter(meal => meal);
        
        displayMeals(meals);
    } catch (error) {
        console.error('Error loading random meals:', error);
        showError('Gagal memuat resep. Silakan coba lagi nanti.');
    }
};

// Fungsi untuk memuat halaman favorit
const loadFavoritesPage = () => {
    const favorites = getFromLocalStorage('favorites') || [];
    
    mealsContainer.innerHTML = '';
    
    if (favorites.length === 0) {
        showError('Belum ada resep favorit.');
        return;
    }
    
    displayMeals(favorites);
};

// Event Listeners
searchButton.addEventListener('click', searchForMeals);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchForMeals();
    }
});

// Debounce untuk pencarian
const debouncedSearch = debounce(searchForMeals, 500);
searchInput.addEventListener('input', debouncedSearch);

favoritesLink.addEventListener('click', (e) => {
    e.preventDefault();
    loadFavoritesPage();
});

// Inisialisasi halaman
const init = async () => {
    // Tampilkan kategori
    await displayCategories();
    
    // Cek apakah ada kategori terakhir yang dipilih
    const lastCategory = getFromLocalStorage('lastCategory');
    if (lastCategory) {
        await loadMealsByCategory(lastCategory);
    } else {
        // Tampilkan resep acak
        await loadRandomMeals();
    }
};

// Jalankan inisialisasi
init();