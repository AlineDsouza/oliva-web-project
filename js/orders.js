/* ARRAY moved to dishes.js for sharing with other pages
//Orders - listagem de produtos
const dishes = [

    {
        name: "Burrata & Heirloom Tomatoes",
        description: "Creamy burrata, sun-ripened tomatoes, fresh basil and extra virgin olive oil.",
        price: 14.00,
        image: "img/dishes/dishes-burrata.png"
    },

    {
        name: "Tuna Tartare",
        description:"Fresh tuna, avocado, citrus dressing and delicate microgreens.",
        price: 16.00,
        image: "img/dishes/dishes-tartare.png"
    },

    {
        name: "Roasted Beetroot Salad",
        description:"Sweet roasted beetroot, goat’s cheese, walnuts and garden leaves",
        price: 12.00,
        image: "img/dishes/dishes-roasted-beetroot.png"
    },

    {
        name: "Herb-Crusted Sea Bass",
        description:"Atlantic sea bass, seasonal vegetables and a bright lemon-herb butter.",
        price: 26.00,
        image: "img/dishes/dishes-salmao.png"
    },

    {
        name: "Grilled Ribeye",
        description:"Tender grilled beef, golden baby potatoes and seasonal asparagus.",
        price: 32.00,
        image: "img/dishes/dishes-grilled-ribeye.png"
    },

    {
        name: "Wild Mushroom Risotto",
        description:"Arborio rice, woodland mushrooms, aged Parmesan and truffle oil.",
        price: 22.00,
        image: "img/dishes/dishes-mushroom-risotto.png"
    },

    {
        name: "Lemon & Herb Chicken",
        description:"Slow-roasted chicken with fragrant herbs, lemon and crisp potatoes.",
        price: 26.00,
        image: "img/dishes/dishes-herb-chicken.png"
    },

    {
        name: "Pistachio Tiramisu",
        description:"Espresso-soaked sponge, silky mascarpone and Sicilian pistachios.",
        price: 9.00,
        image: "img/dishes/dishes-tiramisu.png"
    },

    {
        name: "Chocolate Fondant",
        description:"Warm dark chocolate cake with a molten centre and fresh berries.",
        price: 10.00,
        image: "img/dishes/dishes-chocolate-fondant.png"
    },

    {
        name: "Lemon Meringue Tart",
        description:"Buttery pastry, sharp lemon curd and softly toasted meringue.",
        price: 9.00,
        image: "img/dishes/dishes-tarte-limao.png"
    },

    {
        name: "Rosemary Lemonade",
        description:"Fresh lemon, garden rosemary and a little sparkle.",
        price: 6.00,
        image: "img/dishes/drinks-rosemary-lemonade.png"
    },

    {
        name: "Oliva Spritz",
        description:"Bitter orange, sparkling wine and a fragrant rosemary finish.",
        price: 10.00,
        image: "img/dishes/drinks-cocktail-laranja.png"
    }

];
*/

const productList = document.getElementById("orderProductList");

let cart = [];

for (let i = 0; i < dishes.length; i++) {

 productList.innerHTML += `
        <article class="col-12 col-md-6 col-lg-4">

            <div class="h-100 d-flex flex-column">

                <img src="${dishes[i].image}"
                     class="img-fluid w-100 rounded-1"
                     alt="${dishes[i].name}">

                <div class="d-flex justify-content-between align-items-center mt-3">

                    <h3 class="h4 mb-0">${dishes[i].name}</h3>

                    <span class="small text-nowrap ms-2">
                        €${dishes[i].price.toFixed(2)}
                    </span>

                </div>

                <p class="mt-3 mb-2">
                    ${dishes[i].description}
                </p>

            <button class="btn btn-light border shadow-sm w-100 mt-auto"
                    onclick="addToCart(${i})">
                Add to Order +
            </button>

            </div>

        </article>
    `;
}

// Função que adiciona os pratos ao carrinho
function addToCart(i) {

    let dish = dishes[i];
    let existe = false;

    for (let posicao = 0; posicao < cart.length; posicao++) {

        if (cart[posicao].name == dish.name) {

            existe = true;

            if (cart[posicao].quantidade < 5) {
                cart[posicao].quantidade++;
            }
        }
    }

    if (existe == false) {

        dish.quantidade = 1;
        cart.push(dish);
    }

    updateCart();
}


// Função que apresenta os apresenta os pratos no carrinho
function updateCart() {

    const cartList = document.getElementById("cartList");

    cartList.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartList.innerHTML = "<p>Your basket is waiting for something delicious.</p>";
    }

    for (let i = 0; i < cart.length; i++) {

        let dish = cart[i];

        total += dish.price * dish.quantidade;

        cartList.innerHTML += `
            <div>
                <p>${dish.name}</p>
                <p>€${dish.price.toFixed(2)}</p>

                <button onclick="diminuirPrato(${i})">-</button>

                <span>${dish.quantidade}</span>

                <button onclick="aumentarPrato(${i})">+</button>
            </div>
        `;
    }

    document.getElementById("subtotal").innerHTML = "€" + total.toFixed(2);

    document.getElementById("total").innerHTML = "€" + total.toFixed(2);
}


// Função que remove os pratos do carrinho
function diminuirPrato(i) {

    cart[i].quantidade--;

    if (cart[i].quantidade === 0) {
        cart.splice(i, 1);
    }

    updateCart();
}

// Função que aumenta a quantidade dos pratos
function aumentarPrato(i) {

    if (cart[i].quantidade < 5) {

        cart[i].quantidade++;

    } else {

        alert("Maximum 5 units per dish!");

    }

    updateCart();
}


// Função que limpa o carrinho
function clearCart() {

    cart = [];

    updateCart();
}