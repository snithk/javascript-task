
async function api(){
    let a=await fetch("https://fakestoreapi.com/products")
    let b= await a.json()

        const products=document.getElementById("product");
            b.forEach((element) => {
                products.innerHTML+=`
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
                `
            

            })

            
}
