// API ключ Pixabay
const API_KEY = '53554085-033ab001b431792e04fbd64b8';
const BASE_URL = 'https://pixabay.com/api/';

// Елементи
const searchForm = document.querySelector('.search-form');
const searchInput = searchForm.querySelector('[name="searchQuery"]');
const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

// SimpleLightbox instance
let lightbox = null;

// Обробник відправки форми
searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const searchQuery = searchInput.value.trim();
    
    // Перевірка на порожній рядок
    if (searchQuery === '') {
        iziToast.warning({
            title: 'Warning',
            message: 'Please enter a search query',
            position: 'topRight'
        });
        return;
    }
    
    console.log('=== ПОШУК ЗОБРАЖЕНЬ ===');
    console.log('Запит:', searchQuery);
    
    // Очищаємо галерею перед новим пошуком
    gallery.innerHTML = '';
    
    // Показуємо loader
    loader.style.display = 'block';
    
    // Виконуємо запит
    fetchImages(searchQuery);
});

// Функція для HTTP-запиту
function fetchImages(query) {
    const params = new URLSearchParams({
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: 'true',
        per_page: 40
    });
    
    const url = `${BASE_URL}?${params}`;
    
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log('Отримано результатів:', data.totalHits);
            
            // Ховаємо loader
            loader.style.display = 'none';
            
            // Перевірка чи є результати
            if (data.hits.length === 0) {
                iziToast.info({
                    title: 'Info',
                    message: 'Sorry, there are no images matching your search query. Please try again!',
                    position: 'topRight'
                });
                return;
            }
            
            // Рендеримо галерею
            renderGallery(data.hits);
            
            // Ініціалізуємо SimpleLightbox
            if (lightbox) {
                lightbox.refresh();
            } else {
                lightbox = new SimpleLightbox('.gallery a', {
                    captionsData: 'alt',
                    captionDelay: 250
                });
            }
            
            iziToast.success({
                title: 'Success',
                message: `Found ${data.totalHits} images`,
                position: 'topRight'
            });
        })
        .catch(error => {
            console.error('Помилка:', error);
            loader.style.display = 'none';
            
            iziToast.error({
                title: 'Error',
                message: 'Something went wrong. Please try again later.',
                position: 'topRight'
            });
        });
}

// Функція для рендерингу галереї
function renderGallery(images) {
    const markup = images.map(({ webformatURL, largeImageURL, tags, likes, views, comments, downloads }) => `
        <div class="gallery-item">
            <a class="gallery-link" href="${largeImageURL}">
                <img class="gallery-image" src="${webformatURL}" alt="${tags}" />
            </a>
            <div class="gallery-info">
                <div class="info-item">
                    <span class="info-label">Likes</span>
                    <span class="info-value">${likes}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Views</span>
                    <span class="info-value">${views}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Comments</span>
                    <span class="info-value">${comments}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Downloads</span>
                    <span class="info-value">${downloads}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    gallery.innerHTML = markup;
}

console.log('=== ПОШУК ЗОБРАЖЕНЬ ІНІЦІАЛІЗОВАНО ===');
console.log('Введіть ключове слово та натисніть Search');
