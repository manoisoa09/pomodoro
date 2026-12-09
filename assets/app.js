const toggleBtn = document.querySelector('.toogle_btn');
const sideNav = document.querySelector('.side_nav');
const menuIcon = toggleBtn.querySelector('i');

toggleBtn.addEventListener('click', () => {
    sideNav.classList.toggle('active');

    if (sideNav.classList.contains('active')) {
        menuIcon.className = 'fa-solid fa-xmark';
    } else {
        menuIcon.className = 'fa-solid fa-bars';
    }
});