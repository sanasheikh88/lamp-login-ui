const lamp = document.querySelector('.lamp');
const rope = document.querySelector('.rope');

rope.addEventListener('click', () => {
  lamp.classList.toggle('on');
});