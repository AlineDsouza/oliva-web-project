/* OLD CODE
// Exibe o footer em todas as páginas
fetch("components/footer.html")

  // Lê o conteúdo do ficheiro
  .then(response => response.text())

  // Insere o footer na página
  .then(data => {
    document.getElementById("footer-container").innerHTML = data;
  });
  */

const footer_html_text = `
<!-- Footer -->
<footer>

    <!-- Container principal -->
    <section class="container py-5">

        <!-- Grelha das quatro colunas -->
            <div class="row g-4">

                <!-- Logo e redes sociais -->
                <section class="col-12 col-md-6 col-lg-3">

                    <a href="index.html" class="logo-footer">
                        OLIVA
                    </a>

                    <p class="mt-3 fw-light">
                        Thoughtful food. Genuine hospitality.<br>
                        A taste worth remembering.
                    </p>

                    <nav class="d-flex gap-3" aria-label="Redes sociais">
                        <a href="#"><img src="/icons/instagram.png" alt="Instagram"></a>
                        <a href="#"><img src="/icons/facebook.png" alt="Facebook"></a>
                    </nav>

                </section>

                <!-- Contactos -->
                <section class="col-12 col-md-6 col-lg-3">

                    <h3 class="footer-h3 mb-3">Find us</h3>

                    <div class="mt-3">
                        <p class="mb-1">Rua das Oliveiras 10, 1234-300 Porto</p>
                        <p class="mb-1">+351 000 000 000</p>
                        <p class="mb-1">hello@oliva.example</p>
                    </div>

                </section>


        <!-- Horário -->
        <section class="col-12 col-md-6 col-lg-3">
            <h3 class="footer-h3 mb-3">At your table</h3>

            <p class="mt-3">
                Tuesday – Sunday<br>
                Lunch: 12:00 – 15:00<br>
                Dinner: 18:30 – 22:30<br>
                Closed on Mondays
            </p>
        </section>

        <!-- links -->
        <nav class="col-12 col-md-6 col-lg-3">

            <h3 class="mb-3 footer-h3">A little more OLIVA</h3>

            <ul class="list-unstyled ">
                <li class="mb-2"><a href="menu.html">Our Menu</a></li>
                <li class="mb-2"><a href="orders.html">Online Orders</a></li>
                <li class="mb-2"><a href="about.html">Our Story</a></li>
                <li class="mb-2"><a href="experience.html">Reservations</a></li>
                <li class="mb-2"><a href="contact.html">Contact Us</a></li>
            </ul>

        </nav>

    </section>

    <!-- Barra inferior -->
    <section class="container border-top py-3">

            <div class="row align-items-center">

                <p class="col-12 col-md-6 mb-2 mb-md-0">
                    © 2026 OLIVA. All rights reserved.
                </p>

                <p class="col-12 col-md-6 text-md-end mb-0">
                    Contemporary dining, with a world of inspiration.
                </p>

            </div>

    </section>

</footer>
`;

document.getElementById("footer-container").innerHTML = footer_html_text;