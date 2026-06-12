let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");

function renderCart(){

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.qty;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}">

            <div class="item-details">

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

            </div>

            <div class="qty-box">

                <button onclick="decreaseQty(${index})">-</button>

                <span>${item.qty}</span>

                <button onclick="increaseQty(${index})">+</button>

            </div>

            <button
            class="remove-btn"
            onclick="removeItem(${index})">

                Remove

            </button>

        </div>

        `;
    });

    document.getElementById("total-price")
    .innerText = total.toLocaleString();

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}

function increaseQty(index){

    cart[index].qty++;

    renderCart();
}

function decreaseQty(index){

    if(cart[index].qty > 1){

        cart[index].qty--;

    }else{

        cart.splice(index,1);
    }

    renderCart();
}

function removeItem(index){

    cart.splice(index,1);

    renderCart();
}

renderCart();

// =========================
// CHECKOUT
// =========================

const checkoutBtn =
document.getElementById("checkout-btn");

if(checkoutBtn){

    checkoutBtn.addEventListener("click",()=>{

        let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

        if(cart.length === 0){

            alert("Your cart is empty!");
            return;

        }

        let confirmOrder =
        confirm("Proceed to Checkout?");

        if(confirmOrder){

            // Clear Cart
            localStorage.removeItem("cart");

            // Reset Count
            localStorage.setItem(
                "cart",
                JSON.stringify([])
            );

            // Redirect
            window.location.href = "404.html";

        }

    });

}