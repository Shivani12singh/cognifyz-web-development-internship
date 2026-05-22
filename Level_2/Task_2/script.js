// select Hamburger
const hamburger = document.getElementById('hamburger');

// select navigation link
const navLinks = document.getElementById('navLinks');

// Toggle Menu
hamburger.addEventListener("click",function(){
    navLinks.classList.toggle("active");
});
