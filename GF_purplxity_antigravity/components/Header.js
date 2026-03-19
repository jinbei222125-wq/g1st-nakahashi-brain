
export function Header() {
    return `
    <header class="site-header">
      <div class="container header-container">
        <a href="/" class="logo">W.O.JP</a>
        <nav class="desktop-nav">
          <ul>
            <li><a href="/">TOP</a></li>
            <li><a href="#business">BUSINESS</a></li>
            <li><a href="/company.html">COMPANY</a></li>
            <li><a href="/recruit.html">RECRUIT</a></li>
            <li><a href="/blog.html">BLOG</a></li>
          </ul>
        </nav>
        <button class="mobile-menu-btn" aria-label="Toggle Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      <div class="mobile-nav">
        <ul>
            <li><a href="/">TOP</a></li>
            <li><a href="#business">BUSINESS</a></li>
            <li><a href="/company.html">COMPANY</a></li>
            <li><a href="/recruit.html">RECRUIT</a></li>
            <li><a href="/blog.html">BLOG</a></li>
        </ul>
      </div>
    </header>
  `;
}

export function initHeader() {
    const btn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.mobile-nav');
    if (btn && nav) {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }
}
