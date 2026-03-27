

const hamburger = document.querySelector('.hamburger');
const navlink = document.querySelector('.nav-link');

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active"); 
    navlink.classList.toggle("active");
});

// close element when clicking a link 

document.querySelectorAll(".nav-link a").forEach(link => {
    {
        link.addEventListener("click", () => {

            hamburger.classList.remove("active");
        navlink.classList.remove("active");


        })
        

}
})


document.addEventListener("click", (e) => {
    if (!navlink.contains (e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove("active");
        navlink.classList.remove("active");
    }
})