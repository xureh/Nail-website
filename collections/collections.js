

const mediumButton = document.querySelector('.medium');

const longButton = document.querySelector('.long');

const luxuryButton = document.querySelector('.luxury');

const glitterButton = document.querySelector('.glitter');

const text = document.querySelectorAll('.text');

const shortButton = document.querySelector('.short');
const images = document.querySelectorAll('.featured-products .featured');
const names = document.querySelectorAll('.featured-products .text');

const buttons = document.querySelectorAll('.buttons button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    buttons.forEach(otherButton => {
      otherButton.style.backgroundColor = 'white';
    });
    button.style.backgroundColor = 'pink';
  });
});

shortButton.addEventListener('click', () => {
  images.forEach(image => {
    image.src = '../images/person.png';
  });

  names.forEach(name => {
    name.textContent = 'Short Set';
  });
});



// why can't I change all the text with wuery selector all? only the first text changes