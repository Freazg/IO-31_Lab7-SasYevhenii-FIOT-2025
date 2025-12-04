// Ключ для LocalStorage
const STORAGE_KEY = 'feedback-form-state';

// Об'єкт для зберігання даних форми
let formData = {
    email: '',
    message: ''
};

// Отримуємо елементи
const form = document.querySelector('.feedback-form');
const emailInput = form.elements.email;
const messageInput = form.elements.message;

// Завантаження даних з LocalStorage при завантаженні сторінки
function loadFormData() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        
        if (savedData) {
            formData = JSON.parse(savedData);
            
            // Заповнюємо поля форми збереженими даними
            emailInput.value = formData.email || '';
            messageInput.value = formData.message || '';
            
            console.log('Дані завантажено з LocalStorage:', formData);
        }
    } catch (error) {
        console.error('Помилка завантаження даних з LocalStorage:', error);
    }
}

// Збереження даних в LocalStorage
function saveFormData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
        console.log('Дані збережено в LocalStorage:', formData);
    } catch (error) {
        console.error('Помилка збереження даних в LocalStorage:', error);
    }
}

// Обробник події input (делегування)
form.addEventListener('input', (event) => {
    const fieldName = event.target.name;
    const fieldValue = event.target.value.trim();
    
    // Оновлюємо об'єкт formData
    formData[fieldName] = fieldValue;
    
    // Зберігаємо в LocalStorage
    saveFormData();
    
    console.log(`Поле ${fieldName} змінено:`, fieldValue);
});

// Обробник відправки форми
form.addEventListener('submit', (event) => {
    event.preventDefault();
    
    console.log('=== ВІДПРАВКА ФОРМИ ===');
    
    // Перевірка чи всі поля заповнені
    if (formData.email === '' || formData.message === '') {
        alert('Fill please all fields');
        console.log('Помилка: Не всі поля заповнені');
        return;
    }
    
    // Виводимо дані в консоль
    console.log('Дані форми:');
    console.log(formData);
    
    // Очищаємо LocalStorage
    localStorage.removeItem(STORAGE_KEY);
    console.log('LocalStorage очищено');
    
    // Очищаємо об'єкт formData
    formData = {
        email: '',
        message: ''
    };
    
    // Очищаємо форму
    form.reset();
    console.log('Форма очищена');
    
    alert('Форма успішно відправлена! Перевір Console для деталей.');
});

// Завантажуємо дані при ініціалізації
loadFormData();

console.log('=== ФОРМА ІНІЦІАЛІЗОВАНА ===');
console.log('Поточні дані:', formData);
