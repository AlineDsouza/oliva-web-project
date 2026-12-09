const    searchForm = document.getElementById("searchForm");
const   searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const     searchBox = document.getElementById("searchBox");
const        btnAll = document.getElementById("btnAll");
const   btnStarters = document.getElementById("btnStarters");
const  btnMainCouse = document.getElementById("btnMainCourse");
const    btnDessert = document.getElementById("btnDessert");
const     btnDrinks = document.getElementById("btnDrinks");
let    activeFilter = "none";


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
    let count = 0;
    searchBox.innerHTML = '';
    searchResults.textContent = '';

    for(const dish of dishes)  {
        if(dish.active === true){
            found = true;
            count++;
        }
    }
    
    if(!found){
		searchResults.textContent = "No results found.";
	}

    else {
        let options;

        switch(activeFilter) {
            case "drink":
                options = count > 1 ? "drinks"       : "drink";
                break;
            case "starter":
                options = count > 1 ? "starters"     : "starter";
                break;
            case "main":
                options = count > 1 ? "main courses" : "main course";
                break;  
            case "dessert":
                options = count > 1 ? "desserts"     : "dessert";
                break;
            default:
                options = count > 1 ? "dishes"       : "dish";
        }

        searchResults.textContent = "" + count + " " + options + " found.";

        for(const dish of dishes){
            if(dish.active === true) {
                
                const     itemBox = document.createElement("div");
                itemBox.className = "col mt-3 d-flex align-items-stretch";

                const     itemCard = document.createElement("div");
                itemCard.className = "card p-0 h-100 primary text-primary border border-0";
                
                const     cardHeader = document.createElement("div");
                cardHeader.className = "card-header text-center fw-semibold fs-4";

                const       cardTitle = document.createElement("h5");
                cardTitle  .className = "card-title base-color fw-semibold";
                cardTitle.textContent = dish.name;
                cardHeader.append(cardTitle);

                const cardImage = document.createElement("img");
                cardImage.setAttribute("src", dish.image);
                cardImage.setAttribute("alt", dish.description);
                cardImage.setAttribute("class", "card-img-top m-0");
                
                const     cardBody = document.createElement("div");
                cardBody.className = "card-body";
                
            
                const       cardText = document.createElement("p");
                cardText  .className = "olive card-text";
                cardText.textContent = dish.description;
                cardBody.append(cardText);
                
                const     cardFooter = document.createElement("div");
                cardFooter.className = "card-footer";

                const       cardPrice = document.createElement("p");
                cardPrice  .className = "price fw-semibold fs-1 text-end mb-0";
                cardPrice.textContent = `€${dish.price.toFixed(2)}`;
                cardFooter.append(cardPrice);

                itemCard .append(cardHeader);
                itemCard .append(cardImage);
                itemCard .append(cardBody);
                itemCard .append(cardFooter);
                itemBox  .append(itemCard);
                searchBox.append(itemBox);
            }
        }
    }
}

//Button handlers
btnAll.addEventListener("click", ()  => {
    removeFilter();
    showResults();
});

btnDrinks.addEventListener("click", ()  => {
    filterByTipo("drink");
    showResults();
});

btnStarters.addEventListener("click", ()  => {
    filterByTipo("starter");
    showResults();
});

btnMainCouse.addEventListener("click", ()  => {
    filterByTipo("main");
    showResults();
});

btnDessert.addEventListener("click", ()  => {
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