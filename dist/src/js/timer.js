// Елементи
const dateTimePicker = document.querySelector('#datetime-picker');
const startBtn = document.querySelector('[data-start]');
const daysEl = document.querySelector('[data-days]');
const hoursEl = document.querySelector('[data-hours]');
const minutesEl = document.querySelector('[data-minutes]');
const secondsEl = document.querySelector('[data-seconds]');

// Змінні
let userSelectedDate = null;
let timerId = null;

// Налаштування flatpickr
const options = {
    enableTime: true,
    time_24hr: true,
    defaultDate: new Date(),
    minuteIncrement: 1,
    onClose(selectedDates) {
        const selectedDate = selectedDates[0];
        
        console.log('Обрана дата:', selectedDate);
        
        // Перевірка чи дата в майбутньому
        if (selectedDate <= new Date()) {
            iziToast.error({
                title: 'Error',
                message: 'Please choose a date in the future',
                position: 'topRight'
            });
            startBtn.disabled = true;
            console.log('Помилка: Обрана дата в минулому');
        } else {
            userSelectedDate = selectedDate;
            startBtn.disabled = false;
            console.log('Дата валідна. Кнопка Start активна');
        }
    },
};

// Ініціалізація flatpickr
flatpickr(dateTimePicker, options);

// Функція конвертації мілісекунд
function convertMs(ms) {
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const days = Math.floor(ms / day);
    const hours = Math.floor((ms % day) / hour);
    const minutes = Math.floor(((ms % day) % hour) / minute);
    const seconds = Math.floor((((ms % day) % hour) % minute) / second);

    return { days, hours, minutes, seconds };
}

// Функція додавання нуля
function addLeadingZero(value) {
    return String(value).padStart(2, '0');
}

// Функція оновлення інтерфейсу таймера
function updateTimerDisplay({ days, hours, minutes, seconds }) {
    daysEl.textContent = addLeadingZero(days);
    hoursEl.textContent = addLeadingZero(hours);
    minutesEl.textContent = addLeadingZero(minutes);
    secondsEl.textContent = addLeadingZero(seconds);
}

// Функція запуску таймера
function startTimer() {
    console.log('=== ЗАПУСК ТАЙМЕРА ===');
    console.log('Кінцева дата:', userSelectedDate);
    
    // Робимо кнопку та інпут неактивними
    startBtn.disabled = true;
    dateTimePicker.disabled = true;
    
    // Запускаємо інтервал
    timerId = setInterval(() => {
        const now = new Date();
        const timeLeft = userSelectedDate - now;
        
        if (timeLeft <= 0) {
            // Таймер закінчився
            clearInterval(timerId);
            updateTimerDisplay({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            dateTimePicker.disabled = false;
            
            iziToast.success({
                title: 'Complete',
                message: 'Countdown finished!',
                position: 'topRight'
            });
            
            console.log('Таймер завершено!');
            return;
        }
        
        // Оновлюємо відображення
        const time = convertMs(timeLeft);
        updateTimerDisplay(time);
        
    }, 1000);
}

// Обробник кнопки Start
startBtn.addEventListener('click', startTimer);

console.log('=== ТАЙМЕР ІНІЦІАЛІЗОВАНО ===');
console.log('Оберіть дату в майбутньому та натисніть Start');
