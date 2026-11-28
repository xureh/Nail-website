window.addEventListener('load', function() {
    const loader = document.querySelector('.loader-body')
    setTimeout(() => {
        loader.style.display = 'none' 
    }, 2000)
})


const hamburger = document.getElementById("hamburger");
const navBar = document.getElementById("navBar");

hamburger.addEventListener("click", () => {

    navBar.classList.toggle("active");

    const isOpen = navBar.classList.contains("active");

    hamburger.setAttribute("aria-expanded", isOpen);

});
