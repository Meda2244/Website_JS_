let allproducts = document.querySelector(".products")
let getCart = localStorage.getItem("productInCart")
if(getCart) {
    let item = JSON.parse(getCart)
    drawProduct(item)
}

function drawProduct(products) {
   let y = products.map((item) => {
        return `
        <div class="product-item">
            <img src="${item.imagURL}" alt="${item.title}">
            <div class="product-desc">
                <h2>${item.title}</h2>
                <p>${item.category}</p>
                <span>${item.price} | ${item.color}</span>
            </div>
            <div class="product-action">
                <button class="add-to-cart" onclick="remove(${item.id})">Remove From Cart</button>
            </div>
        </div>
        `
    })
    
    allproducts.innerHTML = y.join('')
}

function remove(id) {
    let cartItems = JSON.parse(localStorage.getItem("productInCart"))
    let updatedCart = cartItems.filter(item => item.id !== id)
    localStorage.setItem("productInCart", JSON.stringify(updatedCart))
    location.reload()
}

drawProduct();