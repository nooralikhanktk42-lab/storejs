const productsContainer = document.getElementById("row-products");

const getAllProducts = async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    const products = await response.json();

    products.forEach((product) => {
        productsContainer.innerHTML += `
        <div class="col-lg-3 col-md-4 col-sm-6 col-12">
            <img src="${product.image}" class="product-img"/>
            <h2>${product.title}</h2>
            <p>$${product.price}</p>
        </div>
        `;
    });
};

getAllProducts();

