let allproducts = document.querySelector(".products")

let products = [
    {
        id: 1,
        title: "Pauline Dress",
        color: "Multicolor",
        price: "EGP 419.30",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_15.17.14_418c26ae-removebg-preview (1).png",
        category: "Clothing"
    },
    {
        id: 2,
        title:"Tom and Gerry set",
        color: "beige",
        price: "EGP 599.40",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_15.17.15_47b3242a-removebg-preview.png",
        category: "Clothing"
    },
    {
        id: 3,
        title:"T-Shirt and Shorts",
        color: "brown",
        price: "EGP 299.40",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_15.17.16_5c78c4ef-removebg-preview.png",
        category: "Clothing"
    },
    {
        id: 4,
        title: "Pajama Set",
        color: "pink",
        price: "EGP 230.40",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_15.17.15_f363f260-removebg-preview.png",
        category: "Clothing"
    },
    {
        id: 5,
        title: "Pajama Set",
        color: "move",
        price: "EGP 280.30",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_15.21.18_5a3cfe4b-removebg-preview.png",
        category: "Clothing"
    },
    {
        id: 6,
        title: "Pajama Set",
        color: "blue",
        price: "$29.99",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_15.17.15_cbd671e7-removebg-preview (2).png",
        category: "Clothing"
    },
     {
        id: 7,
        title: "Dress",
        color: "blue",
        price: "EGP 400.00",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_15.21.18_5dfecc60-removebg-preview.png",
        category: "Clothing"
    },
     {
        id: 8,
        title:"Pajama Set",
        color: "Multicolor",
        price: "EGP 380.00",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_15.17.14_a76847fe-removebg-preview.png",
        category: "Clothing"
    },
     {
        id: 9,
        title:"T-Tshert and Shorts",
        color: "Multicolor",
        price: "EGP 430.30",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_15.17.12_e901d502-removebg-preview.png",
        category: "Clothing"
    },
     {
        id: 10,
        title:"Pajama Set",
        color: "Pink",
        price: "EGP 410.00",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_16.13.10_81a67c7b-removebg-preview.png",
        category: "Clothing"
    },
     {
        id: 11,
        title: "Pajama Set",
        color: "blue",
        price: "EGP 390.30",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_16.13.10_3bcba36b-removebg-preview.png",
        category: "Clothing"
    },
     {
        id: 12,
        title: "Pajama Set",
        color: "blue",
        price: "EGP 466.00",
        imagURL: "images/WhatsApp_Image_2025-08-08_at_16.13.10_afd8af0e-removebg-preview.png",
        category: "Clothing"
    },
    
];

function drowproduct() {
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
                <button class="add-to-cart" onclick="addToCart(${item.id})">Add To Cart</button>
                <i class="fa-solid fa-heart"></i>
            </div>
        </div>
        `
    })
    
    allproducts.innerHTML = y.join('')
}

drowproduct();

let viewProductsDiv = document.querySelector(".viewproduct div")
let badge = document.querySelector(".badge")

let addedItem = localStorage.getItem("productInCart") ? JSON.parse(localStorage.getItem("productInCart")) : [];
if(addedItem) {
    addedItem.map(item => {
        viewProductsDiv.innerHTML += `<p>${item.title}</p>`
    })
    badge.style.display = "block"
    badge.innerHTML = addedItem.length
}

function addToCart(id) {
    let choosenItem = products.find((item) => item.id === id)
    viewProductsDiv.innerHTML += `<p>${choosenItem.title}</p>`

    addedItem = [...addedItem, choosenItem]
    localStorage.setItem("productInCart", JSON.stringify(addedItem))

    let viewProductsDivP = document.querySelectorAll(".viewproduct div p")
    badge.innerHTML = viewProductsDivP.length
    badge.style.display = "block"
    viewproduct.style.display = "block"
}

let cart = document.querySelector(".Cart")
let viewproduct = document.querySelector(".viewproduct")

cart.addEventListener('click', () => {
    if (viewproduct.innerHTML !== "") {
        if (viewproduct.style.display == "block") {
            viewproduct.style.display = "none"
        } else {
            viewproduct.style.display = "block"
        }
    }
});