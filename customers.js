const customerEmail =
localStorage.getItem("userEmail");

if(customerEmail){

    document.getElementById("customerEmail")
    .textContent =customerEmail;

}

// 🔹 BUY NOW BUTTON ACTION
const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        const productCard = e.target.closest(".shop-card");
        const productName = productCard.querySelector("h4").innerText;

        alert(`🛒 You selected: ${productName}\nProceeding to checkout...`);
    });
});


// 🔹 ADD TO CART FUNCTION
let cartCount = 0;

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {

        const productCard = e.target.closest(".shop-card");
        const productName = productCard.querySelector("h4").innerText;

        cartCount++;

        alert(`✅ Added to Cart: ${productName}`);

        console.log("Cart Items:", cartCount);
    });
});


// 🔹 OPTIONAL: SAVE EMAIL FROM LOGIN PAGE
function saveCustomerEmail(email) {
    localStorage.setItem("customerEmail", email);
}

document.addEventListener("DOMContentLoaded", () => {

    const cartItems = document.querySelectorAll(".cart-item");
    const checkoutBtn = document.querySelector(".checkout-btn");

    cartItems.forEach(item => {

        const minusBtn = item.querySelector(".qty-box button:first-child");
        const plusBtn = item.querySelector(".qty-box button:last-child");
        const input = item.querySelector(".qty-box input");
        const priceText = item.querySelector(".cart-info p");
        const removeBtn = item.querySelector(".remove-btn");

        // store clean unit price
        const unitPrice = parseInt(priceText.innerText.replace(/[₹,]/g, ""));

        // INCREASE
        plusBtn.addEventListener("click", () => {
            input.value = parseInt(input.value) + 1;
            updateTotal();
        });

        // DECREASE
        minusBtn.addEventListener("click", () => {
            if (input.value > 1) {
                input.value = parseInt(input.value) - 1;
                updateTotal();
            }
        });

        // REMOVE ITEM
        removeBtn.addEventListener("click", () => {
            item.remove();
            updateTotal();
        });

    });

    // CHECKOUT
    checkoutBtn.addEventListener("click", () => {

        const items = document.querySelectorAll(".cart-item");

        if (items.length === 0) {
            alert("Cart is empty!");
            return;
        }

        if (confirm("Proceed to checkout?")) {
            window.location.href = "404.html";
        }
    });

    // INITIAL CALC
    updateTotal();
});


// =========================
// FIXED TOTAL CALCULATION
// =========================
function updateTotal() {

    let subtotal = 0;

    document.querySelectorAll(".cart-item").forEach(item => {

        const price = parseInt(
            item.querySelector(".cart-info p").innerText.replace(/[₹,]/g, "")
        );

        const qty = parseInt(
            item.querySelector(".qty-box input").value
        );

        subtotal += price * qty;
    });

    const shipping = subtotal > 0 ? 99 : 0;
    const total = subtotal + shipping;

    // FIXED SELECTORS (IMPORTANT)
    const summary = document.querySelector(".cart-summary");

    const pTags = summary.querySelectorAll("p");

    pTags[0].querySelector("span").innerText = "₹" + subtotal;
    pTags[1].querySelector("span").innerText = "₹" + shipping;
    pTags[2].querySelector("span").innerText = "₹" + total;
}

// SUPPORT FORM VALIDATION + SUBMIT
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".support-form-box form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = form.querySelector("input[type='text']").value.trim();
        const email = form.querySelector("input[type='email']").value.trim();
        const issue = form.querySelector("select").value;
        const message = form.querySelector("textarea").value.trim();

        // NAME VALIDATION (only letters + spaces)
        const nameRegex = /^[A-Za-z\s]+$/;

        // EMAIL VALIDATION
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // EMPTY CHECK
        if (!name || !email || !issue || !message || issue === "Choose Issue Type") {
            alert("⚠ Please fill all fields before submitting!");
            return;
        }

        // NAME CHECK
        if (!nameRegex.test(name)) {
            alert("⚠ Name should contain only alphabets!");
            return;
        }

        // EMAIL CHECK
        if (!emailRegex.test(email)) {
            alert("⚠ Please enter a valid email address!");
            return;
        }

        // SUCCESS MESSAGE
        alert("✅ Ticket submitted successfully!");

        // RESET FORM
        form.reset();

        // REDIRECT AFTER SHORT DELAY
        setTimeout(() => {
            window.location.href = "404.html";
        }, 1200);

    });

});

document.addEventListener("DOMContentLoaded", function () {

    const editBtn = document.querySelector(".edit-btn");
    const form = document.querySelector(".profile-form-box form");

    const nameInput = form.querySelector("input[type='text']");
    const emailInput = form.querySelector("input[type='email']");
    const phoneInput = form.querySelectorAll("input[type='text']")[1];
    const addressInput = form.querySelector("textarea");

    // BUTTON CLICK - enable form focus effect
    editBtn.addEventListener("click", function () {
        nameInput.focus();
        alert("✏️ You can now edit your profile details");
    });

    // FORM SUBMIT
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const address = addressInput.value.trim();

        // REGEX
        const nameRegex = /^[A-Za-z\s]+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;

        // EMPTY CHECK
        if (!name || !email || !phone || !address) {
            alert("⚠ Please fill all fields!");
            return;
        }

        // NAME VALIDATION
        if (!nameRegex.test(name)) {
            alert("⚠ Name should contain only alphabets!");
            return;
        }

        // EMAIL VALIDATION
        if (!emailRegex.test(email)) {
            alert("⚠ Please enter a valid email!");
            return;
        }

        // PHONE VALIDATION
        if (!phoneRegex.test(phone)) {
            alert("⚠ Phone number must be exactly 10 digits!");
            return;
        }

        // SUCCESS
        alert("✅ Profile updated successfully!");

        // CLEAR FORM
        form.reset();

        // OPTIONAL: update UI text
        document.getElementById("profileName").textContent = name;
        document.getElementById("profileEmail").textContent = email;

    });

});