//inject current year in footer
const currentTime = new Date();
document.querySelector('#year').textContent = currentTime.getFullYear();

//hamburger menu toggle

const hamburgerElement = document.querySelector('#myButton');
const navElement = document.querySelector('.menuLinks');

// guard in case elements are missing on certain pages
if (hamburgerElement && navElement) {
    hamburgerElement.addEventListener('click', () => {
        hamburgerElement.classList.toggle('open');
        navElement.classList.toggle('open');
    });
}