document.addEventListener("DOMContentLoaded", function () {
    new Swiper(".fondosSwiper", {
        loop: true,
        effect: "slide",
        speed: 800,

        autoplay: {
            delay: 4000,
            disableOnInteraction: false
        },

        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },

        pagination: {
            el: ".swiper-pagination",
            clickable: true
        }
    });
});