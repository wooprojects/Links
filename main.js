// انتخاب عناصر DOM
const anime1Btn = document.getElementById('anime1');
const anime2Btn = document.getElementById('anime2');
const episodesContainer = document.getElementById('episodesContainer');

// انیمه فعال (پیش‌فرض انیمه 1)
let currentAnime = 'anime1';

// تابع نمایش پیام شوخی
function showJokeMessage() {
    // حذف پیام قبلی اگر وجود دارد
    const existingMessage = document.querySelector('.joke-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // ایجاد پیام جدید
    const jokeMessage = document.createElement('div');
    jokeMessage.className = 'joke-message';
    jokeMessage.textContent = 'امید این یک شوخی بود 😎';
    
    // اضافه کردن به صفحه
    document.body.appendChild(jokeMessage);
    
    // حذف خودکار بعد از انیمیشن
    setTimeout(() => {
        if (jokeMessage && jokeMessage.parentNode) {
            jokeMessage.remove();
        }
    }, 2000);
}

// تابع ساخت قسمت‌ها
function createEpisodes(start, end) {
    episodesContainer.innerHTML = ''; // پاک کردن محتوای قبلی
    
    for (let i = start; i <= end; i++) {
        const episodeDiv = document.createElement('div');
        episodeDiv.className = 'episode-item';
        episodeDiv.textContent = `قسمت ${i}`;
        
        // اضافه کردن رویداد کلیک
        episodeDiv.addEventListener('click', showJokeMessage);
        
        episodesContainer.appendChild(episodeDiv);
    }
}

// تابع به‌روزرسانی کلاس فعال دکمه‌ها
function updateActiveButton(activeId) {
    if (activeId === 'anime1') {
        anime1Btn.classList.add('active');
        anime2Btn.classList.remove('active');
    } else {
        anime2Btn.classList.add('active');
        anime1Btn.classList.remove('active');
    }
}

// تابع بارگذاری قسمت‌های انیمه 1 (قسمت 1 تا 12)
function loadAnime1() {
    currentAnime = 'anime1';
    updateActiveButton('anime1');
    createEpisodes(1, 12);
}

// تابع بارگذاری قسمت‌های انیمه 2 (قسمت 1 تا 11)
function loadAnime2() {
    currentAnime = 'anime2';
    updateActiveButton('anime2');
    createEpisodes(1, 11);
}

// رویدادهای کلیک برای دکمه‌های انیمه
anime1Btn.addEventListener('click', loadAnime1);
anime2Btn.addEventListener('click', loadAnime2);

// بارگذاری اولیه (انیمه 1)
loadAnime();
