/* OLD CODE
// Exibição do navbar em todas as páginas
fetch("components/navbar.html")

    // Lê o conteúdo do ficheiro
    .then(response => response.text())

    // Insere o navbar na página
    .then(data => {
        document.getElementById("navbar-container").innerHTML = data;
    });
    */

   const nav_html_text =`
   <nav>
    <!-- Logo -->
    <a href="../index.html">
        <span>OLIVA</span>
    </a>

    <!-- Menu de navegação -->
    <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="menu.html">Menu</a></li>
        <li><a href="orders.html">Orders</a></li>
        <li><a href="about.html">About Us</a></li>
        <li><a href="experience.html">Experience</a></li>
        <li><a href="contact.html">Contact</a></li>
    </ul>

    <!-- Ações da navbar -->
    <div>
        <button class="" id="theme-switch">
            <img src="/oliva-web-project/icons/moon.svg" alt="">
            <img src="/oliva-web-project/icons/sun.svg" alt="">            
        </button>
        <a href="orders.html" aria-label="Ver encomendas"></a>
        <a href="experience.html#bookTable">
            Book a Table
        </a>
    </div>
</nav>
`;

document.getElementById("navbar-container").innerHTML = nav_html_text;