const inputElement = document.getElementsByClassName('main-input');
const placeholderText = inputElement.placeholder;



/*=============== SHOW MENU ===============*/
const showMenu = (toggleId, navId, navSearch, logoImage, searchIcon, loginButtonId) => {
    const mediaQuery = window.matchMedia('(max-width: 480px)');

    const menuIcon = document.getElementById(toggleId);
    const nav = document.getElementById(navId);
    const loginButton = document.getElementById(loginButtonId);
    const searchIconElem = document.getElementById(searchIcon);
    const logoImageElem = document.getElementById(logoImage);
    const navSearchElem = document.getElementById(navSearch);

    menuIcon.addEventListener('click', () => {
        console.log("Click");
        nav.classList.toggle('hidden-class');
        menuIcon.classList.toggle('closed');

        if (mediaQuery.matches) {
            console.log(loginButton);
            logoImageElem.classList.toggle("hidden-class");
            searchIconElem.classList.toggle("hidden-class");
            loginButton.classList.toggle("show_login_button");
            navSearchElem.classList.toggle("active");
        }
    });
};

showMenu('menu-icon', 'nav_link', 'nav_search', 'logo_image', 'search-icon', 'login_button');


// Split the placeholder text and wrap the bold part in a span
const parts = placeholderText.split('...');
const boldPart = `<b>${parts[0]}</b>`;
const remainingText = parts.slice(1).join('');
const newPlaceholder = `${boldPart}${remainingText}`;

inputElement.setAttribute('placeholder', newPlaceholder);

