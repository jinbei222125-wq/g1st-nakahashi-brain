import './style.css';
import { Header, initHeader } from './components/Header.js';
import { Footer } from './components/Footer.js';

document.addEventListener('DOMContentLoaded', () => {
    const app = document.querySelector('#app');

    // Inject Header
    const headerContainer = document.getElementById('header-host');
    if (headerContainer) {
        headerContainer.innerHTML = Header();
        initHeader();
    }

    // Inject Footer
    const footerContainer = document.getElementById('footer-host');
    if (footerContainer) {
        footerContainer.innerHTML = Footer();
    }
});
