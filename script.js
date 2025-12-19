document.querySelector('.newsletter button').addEventListener('click',()=>{
alert('Thank you for subscribing!');
});

// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click',()=>{
navLinks.classList.toggle('show');
});