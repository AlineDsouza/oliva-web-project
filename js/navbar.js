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
        <a class="navbar-brand" href="index.html">
            <span>OLIVA</span>
        </a>

        <!-- Botão menu hambúrguer -->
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

        <!-- Conteúdo da navbar -->
        <div class="collapse navbar-collapse" id="navbarContent">

            <!-- Links de navegação -->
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

            <!-- Ações da navbar -->
            <div class="d-flex align-items-center gap-3">

            <button class="btn" id="theme-switch" aria-label="Change theme">
                <img src="icons/moon.svg" alt="moon icon" width="25" height="25">
                <img src="icons/sun-white.svg" alt="sun icon" width="25" height="25">
            </button>

                <!-- Carrinho --><a href="orders.html" aria-label="View orders"><!-- Ícone do carrinho --></a>

                <!-- Book a Table -->
                <a class="btn btn-book-table" href="experience.html#bookTable">
                    Book a Table
                </a>

            </div>

        </div>

    </div>

</nav>
`;

document.getElementById("navbar-container").innerHTML = nav_html_text;