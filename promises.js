// let mypromise = new Promise((resolve, reject) => {
//     let success = true;
//     if (success) {
//         resolve("My promise is fulfilled");
//     } else {
//         reject("My Promise is Rejected");
//     }
// });
// mypromise.then((data) => {
//     console.log(data)
// }).catch(error => {
//     console.log(error)
// })





// API Calling Promise uses

fetch('https://fakestoreapi.com/products')
    .then((response) => {
        if (!response.ok) {
            throw new Error('Network response structure was not ok');
        }
        return response.json();
    })
    .then((products) => {
        const container = document.getElementById('products-container');
        if (!container) return;
        
        container.innerHTML = '';

        products.forEach((product) => {
            container.innerHTML += `
        <div class="col-lg-3 col-md-4 col-sm-6 col-12 mb-4"> 
          <img src="${product.image}" class="product-img img-fluid" alt="${product.title}"> 
          <h2 class="fs-5 mt-2">${product.title}</h2> 
          <p class="text-truncate">${product.description}</p> 
          <p class="fw-bold">$${product.price}</p> 
        </div>
      `;
        });
    })
    .catch((error) => {
        console.error('Actual Error Detail:', error);
    });
