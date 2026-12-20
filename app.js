const progress = document.getElementById('scroll-progress');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeButton = document.querySelector('.lightbox-close');

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${amount}%`;
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

const storyVideos = [...document.querySelectorAll('.story-video video')];
if ('IntersectionObserver' in window) {
  const videoObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const video = entry.target;
      video.preload = 'metadata';
      const fitFrame = () => {
        if (video.videoWidth && video.videoHeight) {
          video.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
        }
      };
      video.addEventListener('loadedmetadata', fitFrame, { once: true });
      if (video.readyState >= HTMLMediaElement.HAVE_METADATA) fitFrame();
      videoObserver.unobserve(video);
    }
  }, { rootMargin: '240px 0px' });
  storyVideos.forEach((video) => videoObserver.observe(video));
} else {
  storyVideos.forEach((video) => video.addEventListener('loadedmetadata', () => {
    video.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
  }, { once: true }));
}

document.addEventListener('click', (event) => {
  const opener = event.target.closest('[data-full]');
  if (opener) {
    lightboxImage.src = opener.dataset.full;
    lightboxImage.alt = opener.dataset.caption || '';
    lightboxCaption.textContent = opener.dataset.caption || '';
    lightbox.showModal();
    closeButton.focus();
    return;
  }
  if (event.target === closeButton) lightbox.close();
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('close', () => {
  lightboxImage.removeAttribute('src');
});

const dayHeadings = [...document.querySelectorAll('.manuscript h3[id^="day-"]')];
const dayLinks = [...document.querySelectorAll('.day-chip')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.id;
      for (const link of dayLinks) {
        const active = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });
  dayHeadings.forEach((heading) => observer.observe(heading));
}
