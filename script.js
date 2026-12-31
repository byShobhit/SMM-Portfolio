// A tap plays the video in its own place on the page, with sound.
// Starting one video pauses the others.
const boxes = document.querySelectorAll('.video');
boxes.forEach(box => {
  const video = box.querySelector('video');
  box.querySelector('button').addEventListener('click', () => {
    box.classList.add('on');
    video.controls = true;
    video.play().catch(() => {});
    video.focus();
  });
  video.addEventListener('play', () => {
    boxes.forEach(other => { if (other !== box) other.querySelector('video').pause(); });
  });
  video.addEventListener('ended', () => {
    video.controls = false;
    video.load(); // back to the cover picture
    box.classList.remove('on');
  });
});
