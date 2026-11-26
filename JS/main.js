const menuButton = document.querySelector('.hamburgar');
const navigation = document.querySelector('.left-items');

menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    menuButton.innerHTML = `<i class="fa-solid ${isOpen ? 'fa-bars' : 'fa-xmark'}" aria-hidden="true"></i>`;
    navigation.classList.toggle('is-open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        navigation.classList.remove('is-open');
    });
});

const searchInput = document.querySelector('#player-search-input');
const playerCards = [...document.querySelectorAll('.player-card')];
const searchStatus = document.querySelector('.search-status');

searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    playerCards.forEach((card) => {
        const matches = card.querySelector('.player-name').textContent.toLocaleLowerCase().includes(query);
        card.hidden = !matches;
        visibleCount += Number(matches);
    });

    searchStatus.textContent = query && visibleCount === 0
        ? 'No players found.'
        : query
            ? `${visibleCount} player${visibleCount === 1 ? '' : 's'} found.`
            : '';
});

const slides = [...document.querySelectorAll('.banner-slide')];
const carouselDots = [...document.querySelectorAll('.carousel-dot')];
const carousel = document.querySelector('.banner-img');
let activeSlide = 0;
let carouselTimer;

function showSlide(index) {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeSlide;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
        carouselDots[slideIndex].classList.toggle('is-active', isActive);
        carouselDots[slideIndex].setAttribute('aria-pressed', String(isActive));
    });
}

function restartCarousel() {
    window.clearInterval(carouselTimer);
    carouselTimer = window.setInterval(() => showSlide(activeSlide + 1), 5000);
}

document.querySelector('.carousel-previous').addEventListener('click', () => {
    showSlide(activeSlide - 1);
    restartCarousel();
});

document.querySelector('.carousel-next').addEventListener('click', () => {
    showSlide(activeSlide + 1);
    restartCarousel();
});

carouselDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        restartCarousel();
    });
});

carousel.addEventListener('mouseenter', () => window.clearInterval(carouselTimer));
carousel.addEventListener('mouseleave', restartCarousel);
restartCarousel();

const nextMatchDialog = document.querySelector('#next-match-dialog');
nextMatchDialog.querySelector('.dialog-close').addEventListener('click', () => nextMatchDialog.close());
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nextMatchDialog.open) {
        event.preventDefault();
        nextMatchDialog.close();
    }
});
nextMatchDialog.showModal();

const trainingVideoDialog = document.querySelector('#training-video-dialog');
const trainingVideo = trainingVideoDialog.querySelector('.training-video');
const videoAudioToggle = trainingVideoDialog.querySelector('.video-audio-toggle');
const videoPosition = trainingVideoDialog.querySelector('.video-position');
const trainingVideos = [
    { source: 'video/video1.mp4', poster: 'video/video1-thumbnail.jpg' },
    { source: 'video/video2.mp4', poster: 'video/video2-thumbnail.png' },
    { source: 'video/video3.mp4', poster: 'video/video3-thumnail.png' }
];
let activeVideoIndex = 0;

function updateAudioToggle() {
    const isMuted = trainingVideo.muted;
    videoAudioToggle.setAttribute('aria-pressed', String(isMuted));
    videoAudioToggle.setAttribute('aria-label', isMuted ? 'Turn video audio on' : 'Mute video audio');
    videoAudioToggle.innerHTML = `<i class="fa-solid ${isMuted ? 'fa-volume-xmark' : 'fa-volume-high'}" aria-hidden="true"></i><span>${isMuted ? 'Sound off' : 'Sound on'}</span>`;
}

function showTrainingVideo(index) {
    activeVideoIndex = (index + trainingVideos.length) % trainingVideos.length;
    const video = trainingVideos[activeVideoIndex];
    trainingVideo.pause();
    trainingVideo.src = video.source;
    trainingVideo.poster = video.poster;
    videoPosition.textContent = `Video ${activeVideoIndex + 1} of ${trainingVideos.length}`;
    trainingVideo.load();
    trainingVideo.play().catch(() => {});
}

document.querySelectorAll('.video-modal-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
        trainingVideoDialog.showModal();
        showTrainingVideo(activeVideoIndex);
        trainingVideo.muted = false;
        trainingVideo.volume = 1;
        updateAudioToggle();
    });
});

trainingVideoDialog.querySelector('.video-previous').addEventListener('click', () => showTrainingVideo(activeVideoIndex - 1));
trainingVideoDialog.querySelector('.video-next').addEventListener('click', () => showTrainingVideo(activeVideoIndex + 1));

videoAudioToggle.addEventListener('click', () => {
    trainingVideo.muted = !trainingVideo.muted;
    updateAudioToggle();
});

trainingVideoDialog.querySelector('.video-dialog-close').addEventListener('click', () => trainingVideoDialog.close());
trainingVideoDialog.addEventListener('click', (event) => {
    if (event.target === trainingVideoDialog) {
        trainingVideoDialog.close();
    }
});
trainingVideoDialog.addEventListener('close', () => {
    trainingVideo.pause();
    trainingVideo.currentTime = 0;
});