// База данных с информацией о родственниках
const familyData = {
    'alexey': {
        title: 'Алексей Михайлович Кононенко',
        desc: 'Основатель рода. Родился в 1947 году.',
        list: ['Жил и учился в ст. Сергиевской', 'Поженился в 23 года на Галине', 'Мастер на все руки'],
        bioLink: 'bio_alexey.html',
        photoLink: 'images/alexey.jpg'
    },
    'galina': {
        title: 'Галина Леонидовна Кононенко',
        desc: 'Хранительница очага. Родилась в 1947 году.',
        list: ['Училась в СОШ № 6', 'Вышла замуж в 23 года', 'Любимая бабушка'],
        bioLink: 'bio_galina.html',
        photoLink: 'images/galina.jpg'
    },
    'natalya': {
        title: 'Назина Наталья Алексеевна',
        desc: 'Мама. Родилась в 1983 году.',
        list: ['Родилась в г. Кореновске', 'Училась на бухгалтера', 'Живет в ст. Сергиевской'],
        bioLink: 'bio_natalya.html',
        photoLink: 'images/natalya.jpg'
    },
    'polina': {
        title: 'Назина Полина Викторовна',
        desc: 'Родилась в 2009 году.',
        list: ['Студентка-программист', 'Училась в СОШ № 6', 'Увлекается маникюром и ресницами'],
        bioLink: 'bio_polina.html',
        photoLink: 'images/polina.jpg'
    },
    'arseniy': {
        title: 'Назин Арсений Викторович',
        desc: 'Родился в 2012 году.',
        list: ['Ученик 9 класса СОШ № 6', 'Увлекается видеоиграми'],
        bioLink: 'bio_arseniy.html',
        photoLink: 'images/arseniy.jpg'
    }
};

// Логика модального окна (биография)
function openModal(personId) {
    const data = familyData[personId];
    if (!data) return;

    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-desc').innerText = data.desc;
    
    const listContainer = document.getElementById('modal-list');
    listContainer.innerHTML = '';
    data.list.forEach(item => {
        const li = document.createElement('li');
        li.innerText = item;
        listContainer.appendChild(li);
    });

    document.getElementById('modal').style.display = 'flex';

    // Кнопка "Полная биография"
    const bioBtn = document.getElementById('full-bio-btn');
    bioBtn.onclick = function() {
        window.location.href = data.bioLink;
    };

    // Кнопка "Фото"
    const photoBtn = document.getElementById('photo-btn');
    photoBtn.onclick = function() {
        closeModal(); 
        
        // Вставляем ФИО в заголовок над фото
        document.getElementById('photo-title').innerText = 'Фото: ' + data.title;
        document.getElementById('large-photo').src = data.photoLink;
        document.getElementById('photo-modal').style.display = 'flex';
    };
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Логика модального окна (фото)
function closePhotoModal() {
    document.getElementById('photo-modal').style.display = 'none';
}

// Закрытие окон при клике на темный фон вокруг них
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    const photoModal = document.getElementById('photo-modal');
    
    if (event.target == modal) {
        closeModal();
    }
    if (event.target == photoModal) {
        closePhotoModal();
    }
}

// Логика масштабирования
let currentScale = 1;

function changeScale(step) {
    currentScale += step;
    if (currentScale < 0.5) currentScale = 0.5;
    if (currentScale > 2) currentScale = 2;
    
    const treeContainer = document.querySelector('.tree-container');
    treeContainer.style.transform = `scale(${currentScale})`;
    treeContainer.style.transition = 'transform 0.3s ease';
}

function resetScale() {
    currentScale = 1;
    const treeContainer = document.querySelector('.tree-container');
    treeContainer.style.transform = 'scale(1)';
}