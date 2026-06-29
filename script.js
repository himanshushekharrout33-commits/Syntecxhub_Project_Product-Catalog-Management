// Product Catalogue Management
// Designed by Himanshu Shekhar Rout

const form = document.getElementById("productForm");
const productContainer = document.getElementById("productContainer");

const search = document.getElementById("search");
const filterCategory = document.getElementById("filterCategory");
const sortPrice = document.getElementById("sortPrice");

const totalProducts = document.getElementById("totalProducts");
const totalStock = document.getElementById("totalStock");
const inventoryValue = document.getElementById("inventoryValue");

let products = JSON.parse(localStorage.getItem("products")) || [];

// Save to Local Storage
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

// Update Dashboard
function updateDashboard() {
    totalProducts.textContent = products.length;

    let stock = 0;
    let value = 0;

    products.forEach(product => {
        stock += Number(product.quantity);
        value += Number(product.price) * Number(product.quantity);
    });

    totalStock.textContent = stock;
    inventoryValue.textContent = "₹" + value.toLocaleString();
}

// Display Products
function displayProducts(list = products) {

    productContainer.innerHTML = "";

    if (list.length === 0) {
        productContainer.innerHTML = `
            <h2 style="text-align:center;">No Products Found</h2>
        `;
        return;
    }

    list.forEach((product, index) => {

        productContainer.innerHTML += `
        <div class="product-card">

            <img src="${product.image || "https://via.placeholder.com/300"}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p><b>Category:</b> ${product.category}</p>

                <p class="price">₹${product.price}</p>

                <p><b>Quantity:</b> ${product.quantity}</p>

                <p>${product.description}</p>

                <div class="actions">

                    <button class="edit-btn"
                        onclick="editProduct(${index})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteProduct(${index})">
                        Delete
                    </button>

                </div>

            </div>

        </div>
        `;
    });

    updateDashboard();
}

// Add Product
form.addEventListener("submit", function(e) {

    e.preventDefault();

    const product = {

        name: document.getElementById("name").value,

        category: document.getElementById("category").value,

        price: document.getElementById("price").value,

        quantity: document.getElementById("quantity").value,

        image: document.getElementById("image").value,

        description: document.getElementById("description").value

    };

    products.push(product);

    saveProducts();

    displayProducts();

    form.reset();

});

// Delete Product
function deleteProduct(index) {

    if(confirm("Delete this product?")){

        products.splice(index,1);

        saveProducts();

        displayProducts();

    }

}

// Edit Product
function editProduct(index){

    const product = products[index];

    document.getElementById("name").value = product.name;
    document.getElementById("category").value = product.category;
    document.getElementById("price").value = product.price;
    document.getElementById("quantity").value = product.quantity;
    document.getElementById("image").value = product.image;
    document.getElementById("description").value = product.description;

    products.splice(index,1);

    saveProducts();

    displayProducts();

}

// Search
search.addEventListener("keyup", function(){

    const keyword = search.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    displayProducts(filtered);

});

// Filter
filterCategory.addEventListener("change", function(){

    if(filterCategory.value === "All"){

        displayProducts();

        return;

    }

    const filtered = products.filter(product =>
        product.category === filterCategory.value
    );

    displayProducts(filtered);

});

// Sort
sortPrice.addEventListener("change", function(){

    let sorted = [...products];

    if(sortPrice.value === "low"){

        sorted.sort((a,b)=>a.price-b.price);

    }

    else if(sortPrice.value === "high"){

        sorted.sort((a,b)=>b.price-a.price);

    }

    displayProducts(sorted);

});

// Initial Load
displayProducts();
image: "images/iphone.jpg"