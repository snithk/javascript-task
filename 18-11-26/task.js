function fetchcallback() {
    fetch("https://fakestoreapi.com/products")
        .then((res) => {
            if (!res.ok) {
                throw new Error(`Request failed: ${res.status}`);
            }
            return res.json();
        })
        .then((products) => {

            const productContainer = document.getElementById("product");

            products.forEach((element) => {

                productContainer.innerHTML += `
                    <div class="product">

                        <div class="imageclass">
                            <img src="${element.image}" alt="${element.title}">
                        </div>

                        <div class="details">
                            

                            <div class="basicinfo">
                                <div class="title">${element.title}</div>
                                <div class="rating">⭐ ${element.rating.rate}</div>
                                <div class="description">${element.description}</div>
                                <div class="price">$${element.price}</div>
                                <button>Add to Cart</button>
                            </div>

                        </div>
                    </div>
                `;
            });

  
        })
        .catch((error) => {
            console.error("Could not fetch products:", error);
            document.getElementById("status").innerText = "Failed to load products";
        });
}

