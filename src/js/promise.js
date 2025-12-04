// Отримуємо форму
const form = document.querySelector('.form');

// Обробник відправки форми
form.addEventListener('submit', (event) => {
    event.preventDefault();
    
    // Отримуємо значення з форми
    const delay = Number(form.elements.delay.value);
    const state = form.elements.state.value;
    
    console.log('=== СТВОРЕННЯ ПРОМІСУ ===');
    console.log(`Затримка: ${delay}ms`);
    console.log(`Стан: ${state}`);
    
    // Створюємо проміс
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            if (state === 'fulfilled') {
                resolve(delay);
            } else {
                reject(delay);
            }
        }, delay);
    });
    
    // Обробляємо проміс
    promise
        .then((delay) => {
            const message = `Fulfilled promise in ${delay}ms`;
            console.log(message);
            
            iziToast.success({
                title: 'Success',
                message: message,
                position: 'topRight',
                backgroundColor: '#4caf50',
                messageColor: 'white',
                titleColor: 'white'
            });
        })
        .catch((delay) => {
            const message = `Rejected promise in ${delay}ms`;
            console.log(message);
            
            iziToast.error({
                title: 'Error',
                message: message,
                position: 'topRight',
                backgroundColor: '#f44336',
                messageColor: 'white',
                titleColor: 'white'
            });
        });
});

console.log('=== ГЕНЕРАТОР ПРОМІСІВ ІНІЦІАЛІЗОВАНО ===');
console.log('Заповніть форму та натисніть "Create notification"');
