import { getMealById } from './modules/api.js';
import { renderMealDetail, showError } from './modules/ui.js';
import { addToViewHistory } from './modules/storage.js';
import { getUrlParam } from './modules/utils.js';

// DOM Elements
const mealDetailContainer = document.getElementById('meal-detail-container');

// Fungsi untuk memuat detail resep
const loadMealDetail = async () => {
    // Ambil ID dari URL
    const mealId = getUrlParam('id');
    
    if (!mealId) {
        showError('ID resep tidak ditemukan.');
        return;
    }
    
    try {
        const data = await getMealById(mealId);
        const meal = data.meals[0];
        
        if (!meal) {
            showError('Resep tidak ditemukan.');
            return;
        }
        
        // Tambahkan ke riwayat penampilan
        addToViewHistory(meal);
        
        // Tampilkan detail resep
        renderMealDetail(meal);
    } catch (error) {
        console.error('Error loading meal detail:', error);
        showError('Gagal memuat detail resep. Silakan coba lagi nanti.');
    }
};

// Inisialisasi halaman
loadMealDetail();