const   searchForm = document.getElementById("searchForm");
const  searchInput = document.getElementById("searchInput");
const    searchBox = document.getElementById("searchBox");
const       btnAll = document.getElementById("btnAll");
const  btnStarters = document.getElementById("btnStarters");
const btnMainCouse = document.getElementById("btnMainCourse");
const   btnDessert = document.getElementById("btnDessert");
const    btnDrinks = document.getElementById("btnDrinks");
let   activeFilter = "none";


/**
 * Makes a set of elements active making the others inactive (hiden)
 * 
 * @param {String} type type of element active, starter, main, dessert, drink
 */
function filterByTipo(type) {
    for(const dish of dishes){
        if(dish.type === type){
			dish.active = true;
        }
		else{
			dish.active = false;
		}
    }

    activeFilter = type;
}

/**
 * Removes any filter, turns all elements active
 */
function removeFilter(){
    for(const dish of dishes){
        dish.active = true;
    }

    activeFilter = "none"
}

/**
 * Makes a search and turns active only elements containing the provided keyword
 * 
 * @param {String} word keyword to be searched
 */
function search(word) {
    let found = false;

    for(const dish of dishes){
        if(dish.active === false){
            continue;
        }

        if(dish.name.toLowerCase().includes(word.toLowerCase()) || dish.description.toLowerCase().includes(word.toLowerCase())) {
            found = true;
           }

       else {
            dish.active = false;
        }
    }
}

/**
 * Shows all active elements, displays a "nothing found" message when there's no active elements
 */
function showResults(){
	let found = false;
    searchBox.innerHTML = '';

    for(const dish of dishes){
        if(dish.active === true) {
			found = true;
            const     itemBox = document.createElement("div");
            itemBox.className = "col";

            const     itemCard = document.createElement("div");
            itemCard.className = "card p-0 h-100 rounded-1";
            
            const cardImage = document.createElement("img");
            cardImage.setAttribute("src", dish.image);
            cardImage.setAttribute("alt", dish.description);
            cardImage.setAttribute("class", "card-img-top m-0");
            itemCard.appendChild(cardImage);

            const     cardBody = document.createElement("div");
            cardBody.className = "card-body";
            
            const       cardTitle = document.createElement("h5");
              cardTitle.className = "card-title";
            cardTitle.textContent = dish.name;
            cardBody.appendChild(cardTitle);

            const       cardText = document.createElement("p");
              cardText.className = "card-text";
            cardText.textContent = dish.description;
            cardBody.appendChild(cardText);
            
            const       cardPrice = document.createElement("p");
              cardPrice.className = "badge text-bg-success";
            cardPrice.textContent = `€${dish.price.toFixed(2)}`;
            cardBody.appendChild(cardPrice);

            itemCard .appendChild(cardBody);
            itemBox  .appendChild(itemCard);
            searchBox.appendChild(itemBox);
        }
    }

	if(!found){
		const notFound = document.createElement("p");
		notFound.textContent = "No results";
		
		searchBox.appendChild(notFound);
	}
}

//Button handlers
btnAll.addEventListener("click", (event)  => {
    event.preventDefault();
    removeFilter();
    showResults();
});

btnDrinks.addEventListener("click", (event)  => {
    event.preventDefault();
    filterByTipo("drink");
    showResults();
});

btnStarters.addEventListener("click", (event)  => {
    event.preventDefault();
    filterByTipo("starter");
    showResults();
});

btnMainCouse.addEventListener("click", (event)  => {
    event.preventDefault();
    filterByTipo("main");
    showResults();
});

btnDessert.addEventListener("click", (event)  => {
    event.preventDefault();
    filterByTipo("dessert");
    showResults();
});

//Search handler
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    search(searchInput.value.trim());
    searchInput.value="";
    showResults();
    
    if(activeFilter === "none"){
        removeFilter();
    }
    
    else {
        filterByTipo(activeFilter);
    }
});


// Loads with the page
showResults();