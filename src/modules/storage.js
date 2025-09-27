// Fungsi untuk menyimpan data ke localStorage
export const saveToLocalStorage = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
};

// Fungsi untuk mengambil data dari localStorage
export const getFromLocalStorage = (key) => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error getting from localStorage:', error);
        return null;
    }
};

// Fungsi untuk menyimpan data ke sessionStorage
export const saveToSessionStorage = (key, data) => {
    try {
        sessionStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Error saving to sessionStorage:', error);
    }
};

// Fungsi untuk mengambil data dari sessionStorage
export const getFromSessionStorage = (key) => {
    try {
        const data = sessionStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error getting from sessionStorage:', error);
        return null;
    }
};

// Fungsi untuk menambahkan resep ke favorit
export const addToFavorites = (meal) => {
    const favorites = getFromLocalStorage('favorites') || [];
    
    // Cek apakah resep sudah ada di favorit
    const existingIndex = favorites.findIndex(fav => fav.idMeal === meal.idMeal);
    
    if (existingIndex === -1) {
        favorites.push(meal);
        saveToLocalStorage('favorites', favorites);
        return true;
    }
    
    return false;
};

// Fungsi untuk menghapus resep dari favorit
export const removeFromFavorites = (mealId) => {
    const favorites = getFromLocalStorage('favorites') || [];
    
    const updatedFavorites = favorites.filter(fav => fav.idMeal !== mealId);
    saveToLocalStorage('favorites', updatedFavorites);
    
    return updatedFavorites;
};

// Fungsi untuk mendapatkan semua favorit
export const getFavorites = () => {
    return getFromLocalStorage('favorites') || [];
};

// Fungsi untuk menambahkan riwayat penampilan resep
export const addToViewHistory = (meal) => {
    const history = getFromSessionStorage('viewHistory') || [];
    
    // Cek apakah resep sudah ada di riwayat
    const existingIndex = history.findIndex(item => item.idMeal === meal.idMeal);
    
    if (existingIndex !== -1) {
        // Hapus dari posisi lama
        history.splice(existingIndex, 1);
    }
    
    // Tambahkan ke awal array
    history.unshift(meal);
    
    // Batasi riwayat hanya 10 item terakhir
    if (history.length > 10) {
        history.pop();
    }
    
    saveToSessionStorage('viewHistory', history);
};