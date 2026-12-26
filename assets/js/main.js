/*=============== SHOW MENU ===============*/

/*===== Menu Show =====*/
/* Validate if constant exists */

/*===== Hide Show =====*/
/* Validate if constant exists */

/*=============== IMAGE GALLERY ===============*/

/*=============== SWIPER CATEGORIES ===============*/

var swiperCategories = new Swiper('.categories__container',{
    spaceBetween: 24,
    loop: true,

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 4,
            spaceBetween: 40,
        },
        1400: {
            slidesPerView: 6,
            spaceBetween: 24,
        },
    }
});
/*=============== SWIPER PRODUCTS ===============*/
var swiperProducts = new Swiper('.new__container',{
    spaceBetween: 24,
    loop: true,

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 4,
            spaceBetween: 40,
        },
        1400: {
            slidesPerView: 4,
            spaceBetween: 24,
        },
    }
});
/*=============== PRODUCTS TABS ===============*/
const tabs = document.querySelectorAll('[data-target]');
const tabContents = document.querySelectorAll('.tab__item');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {

        const target = document.querySelector(tab.dataset.target);

        // সব Content থেকে active-tab সরানো
        tabContents.forEach((tabContent) => {
            tabContent.classList.remove('active-tab');
        });

        // নির্বাচিত Content-এ active-tab যোগ
        if (target) {
            target.classList.add('active-tab');
        }

        // সব Button থেকে active-tab সরানো
        tabs.forEach((tab) => {
            tab.classList.remove('active-tab');
        });

        // নির্বাচিত Button-এ active-tab যোগ
        tab.classList.add('active-tab');

    });
});