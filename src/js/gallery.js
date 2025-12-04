// Масив зображень
const images = [
    {
        preview: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
        original: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200',
        description: 'Гірський пейзаж',
    },
    {
        preview: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400',
        original: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200',
        description: 'Природа та ліс',
    },
    {
        preview: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400',
        original: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200',
        description: 'Квіти на полі',
    },
    {
        preview: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400',
        original: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200',
        description: 'Океан та небо',
    },
    {
        preview: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400',
        original: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1200',
        description: 'Кіт',
    },
    {
        preview: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=400',
        original: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=1200',
        description: 'Сонячний захід',
    },
];

// Отримуємо контейнер галереї
const galleryContainer = document.querySelector('.gallery');

// Функція створення розмітки галереї
function createGalleryMarkup(images) {
    return images.map(({ preview, original, description }) => `
        <li class="gallery-item">
            <img class="gallery-image" src="${preview}" alt="${description}" data-source="${original}">
            <div class="gallery-description">${description}</div>
        </li>
    `).join('');
}

// Додаємо розмітку в DOM
galleryContainer.innerHTML = createGalleryMarkup(images);

// Делегування подій - слухач на контейнері галереї
galleryContainer.addEventListener('click', onGalleryItemClick);

function onGalleryItemClick(event) {
    // Перевіряємо чи клік був по зображенню
    if (event.target.nodeName !== 'IMG') {
        return;
    }

    // Отримуємо посилання на велике зображення
    const largeImageURL = event.target.dataset.source;
    const imageAlt = event.target.alt;

    console.log('Відкриваємо модальне вікно з зображенням:', largeImageURL);

    // Створюємо модальне вікно з basicLightbox
    const instance = basicLightbox.create(`
        <img src="${largeImageURL}" alt="${imageAlt}" width="800">
    `);

    instance.show();
}

console.log('Галерея завантажена. Кількість зображень:', images.length);
