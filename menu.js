document.addEventListener('DOMContentLoaded', () => {
    const menuToggleIcon = document.querySelector('.menu-toggle-icon');
    const sidebar = document.querySelector('.sidebar');
    const content = document.querySelector('.content-wrapper');

    if (!menuToggleIcon || !sidebar || !content) {
        return;
    }

    menuToggleIcon.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        sidebar.classList.toggle('active');
        this.classList.toggle('active');
    });

    content.addEventListener('click', function(e) {
        if (window.innerWidth < 768 && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
            menuToggleIcon.classList.remove('active');
        }
    });
});