const menuBtn = document.querySelector(".menu-btn")
const navLinks = document.querySelector(".nav-links")

if(menuBtn && navLinks){
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

const shopBtn = document.querySelector(".btn-primary");

if(shopBtn){
    shopBtn.addEventListener("click", () => {
        window.location.href = "ShopPage/shop.html";
    });
}

const reserveBtn = document.querySelector(".btn-secondary");

if(reserveBtn){
    reserveBtn.addEventListener("click", () => {
        window.location.href = "ReservationPage/reservation.html";
    });
}

const form = document.querySelector(".newsletter-form");

if(form){
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you for subscribing!");
    });
}
const footerFormBtn = document.querySelector(".footer-newsletter button");
if(footerFormBtn){
footerFormBtn.addEventListener("click", () => {

    const email =
    document.querySelector(".footer-newsletter input").value;
    if(email.trim() === ""){
        alert("Please enter your email.");
        return;
    }
    alert("Thanks for subscribing!");
})};
const bookingForm = document.querySelector(".booking-form");

if(bookingForm){
    bookingForm.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Your reservation request has been submitted!");
    });
}
const socialLinks = document.querySelectorAll(".socials a");

socialLinks.forEach(link => {
    link.addEventListener("mouseenter", () => {
        link.style.transform = "scale(1.1)";
    });

    link.addEventListener("mouseleave", () => {
        link.style.transform = "scale(1)";
    });
});
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const btn = item.querySelector(".faq-question");

    btn.addEventListener("click", () => {
        const answer = item.querySelector(".faq-answer");
        const icon = btn.querySelector("span");

        if(answer.style.display === "block"){
            answer.style.display = "none";
            icon.textContent = "+";
        } else {
            answer.style.display = "block";
            icon.textContent = "−";
        }
    });
});
const buttons = document.querySelectorAll(".filter-buttons button");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        buttons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
    });
});
const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {
    button.addEventListener("click", () => {
        button.textContent = "✓ Added";
    });
});