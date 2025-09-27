// Base URL untuk API
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Fungsi untuk mengambil data dari API
const fetchData = async (endpoint) => {
    try {
        const response = await fetch(`${BASE_URL}${endpoint}`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
};

// Fungsi untuk mencari resep berdasarkan nama
export const searchMeals = async (query) => {
    return fetchData(`/search.php?s=${query}`);
};

// Fungsi untuk mendapatkan detail resep berdasarkan ID
export const getMealById = async (id) => {
    return fetchData(`/lookup.php?i=${id}`);
};

// Fungsi untuk mendapatkan kategori resep
export const getCategories = async () => {
    return fetchData(`/categories.php`);
};

// Fungsi untuk mendapatkan resep berdasarkan kategori
export const getMealsByCategory = async (category) => {
    return fetchData(`/filter.php?c=${category}`);
};

// Fungsi untuk mendapatkan resep acak
export const getRandomMeal = async () => {
    return fetchData(`/random.php`);
};