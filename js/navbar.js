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
<nav class="navbar navbar-expand-lg fixed-top py-2">
    
    <div class="container">

    <!-- Logo -->
    <a class="navbar-brand order-1" href="index.html">
        <span>OLIVA</span>
    </a>

    <!-- Links de navegação -->
    <div class="collapse navbar-collapse order-3 order-lg-2"
         id="navbarContent">

        <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-1">

            <li class="nav-item">
                <a class="nav-link" href="index.html">Home</a>
            </li>

            <li class="nav-item">
                <a class="nav-link" href="menu.html">Menu</a>
            </li>

            <li class="nav-item">
                <a class="nav-link" href="orders.html">Orders</a>
            </li>

            <li class="nav-item">
                <a class="nav-link" href="about.html">About Us</a>
            </li>

            <li class="nav-item">
                <a class="nav-link" href="experience.html">Experience</a>
            </li>

            <li class="nav-item">
                <a class="nav-link" href="contact.html">Contact</a>
            </li>

        </ul>

    </div>

    <!-- Ações da navbar -->
    <div class="d-flex align-items-center gap-2 ms-auto order-2 order-lg-3">

        <!-- Dark mode -->
        <button class="btn" id="theme-switch" aria-label="Change theme">
            <img src="icons/moon.svg" alt="" width="25" height="25">
            <img src="icons/sun-white.svg" alt="" width="25" height="25">
        </button>

        <!-- Book a Table -->
        <a class="btn btn-book-table" href="experience.html#bookTable">
            Book a Table
        </a>

        <!-- Hamburger -->
        <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
            aria-controls="navbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation">

            <span class="navbar-toggler-icon"></span>
        </button>

    </div>

</div>

</nav>
`;

document.getElementById("navbar-container").innerHTML = nav_html_text;