const adminEmail =
localStorage.getItem("userEmail");

if(adminEmail){

    document.getElementById("adminEmail")
    .textContent = adminEmail;

}

// DELETE PRODUCT CARD
function deleteProduct(btn) {

    let card = btn.closest(".product-item-card");

    if (confirm("Delete this product?")) {
        card.remove();
    }
}


// EDIT PRODUCT CARD (NO VALIDATION)
function editProduct(btn) {

    let card = btn.closest(".product-item-card");

    let name = card.querySelector("h4");
    let category = card.querySelector(".product-category-tag");
    let price = card.querySelector(".product-details-row span");

    let newName = prompt("Edit Product Name:", name.innerText);
    let newCategory = prompt("Edit Category:", category.innerText);
    let newPrice = prompt("Edit Price:", price.innerText.replace("₹", ""));

    // allow everything (no validation)
    if (newName !== null && newCategory !== null && newPrice !== null) {

        name.innerText = newName;
        category.innerText = newCategory;
        price.innerText = "₹" + newPrice;

    }
}

// VIEW + DELETE FUNCTIONALITY (CUSTOMER TABLE)

document.addEventListener("DOMContentLoaded", function () {

    const viewButtons = document.querySelectorAll(".action-view");
    const deleteButtons = document.querySelectorAll(".action-delete");

    // =========================
    // VIEW BUTTON
    // =========================
    viewButtons.forEach((btn) => {
        btn.addEventListener("click", function () {

            const row = this.closest("tr");
            const name = row.cells[1].innerText;
            const email = row.cells[2].innerText;
            const phone = row.cells[3].innerText;
            const city = row.cells[4].innerText;
            const status = row.cells[5].innerText;

            alert(
                "Customer Details:\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n" +
                "Phone: " + phone + "\n" +
                "City: " + city + "\n" +
                "Status: " + status
            );
        });
    });

    // =========================
    // DELETE BUTTON
    // =========================
    deleteButtons.forEach((btn) => {
        btn.addEventListener("click", function () {

            const row = this.closest("tr");
            const name = row.cells[1].innerText;

            const confirmDelete = confirm(
                "Are you sure you want to delete " + name + "?"
            );

            if (confirmDelete) {
                row.remove();
            }

        });
    });

});

// =========================
// SALES SECTION JS
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const filter = document.querySelector(".sales-filter");
    const downloadBtn = document.querySelector(".download-report-btn");
    const tableRows = document.querySelectorAll(".sales-table tbody tr");

    // =========================
    // FILTER ACTION (DEMO ONLY)
    // =========================

    filter.addEventListener("change", function () {
        const value = filter.value;

        // simple UI feedback (you can replace with real filtering logic)
        console.log("Selected Filter:", value);

        tableRows.forEach((row, index) => {
            row.style.opacity = "0.4";
            row.style.transform = "scale(0.98)";

            setTimeout(() => {
                row.style.opacity = "1";
                row.style.transform = "scale(1)";
            }, index * 100);
        });
    });

    // =========================
    // DOWNLOAD REPORT ACTION
    // =========================

    downloadBtn.addEventListener("click", function (e) {
        e.preventDefault();

        // fake download animation
        downloadBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Downloading...`;

        setTimeout(() => {
            downloadBtn.innerHTML = `<i class="fas fa-download"></i> Download Report`;

            alert("📊 Report downloaded successfully!");

            // redirect if needed
            window.location.href = "404.html";

        }, 1500);
    });

});

// ==========================
// SETTINGS VALIDATION
// ==========================

document.addEventListener("DOMContentLoaded", function () {

    const profileForm = document.querySelectorAll(".settings-form")[0];
    const passwordForm = document.querySelectorAll(".settings-form")[1];

    // ======================
    // PROFILE UPDATE
    // ======================
    if (profileForm) {
        profileForm.querySelector("button").addEventListener("click", function (e) {
            e.preventDefault();

            const inputs = profileForm.querySelectorAll("input");

            const name = inputs[0].value.trim();
            const email = inputs[1].value.trim();
            const phone = inputs[2].value.trim();
            const city = inputs[3].value.trim();

            if (!name || !email || !phone || !city) {
                alert("❌ All profile fields are required");
                return;
            }

            if (!/^[A-Za-z\s]+$/.test(name)) {
                alert("❌ Name should contain only alphabets");
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert("❌ Enter a valid email format");
                return;
            }

            if (!/^\d{10}$/.test(phone)) {
                alert("❌ Phone number must be exactly 10 digits");
                return;
            }

            if (!/^[A-Za-z\s]+$/.test(city)) {
                alert("❌ City should contain only letters");
                return;
            }

            alert("✅ Profile updated successfully!");

            // ✅ CLEAR PROFILE FORM
            inputs.forEach(input => input.value = "");
        });
    }

    // ======================
    // PASSWORD UPDATE
    // ======================
    if (passwordForm) {
        passwordForm.querySelector("button").addEventListener("click", function (e) {
            e.preventDefault();

            const inputs = passwordForm.querySelectorAll("input");

            const current = inputs[0].value.trim();
            const newPass = inputs[1].value.trim();
            const confirmPass = inputs[2].value.trim();

            if (!current || !newPass || !confirmPass) {
                alert("❌ All password fields are required");
                return;
            }

            if (newPass.length < 6) {
                alert("❌ Password must be more than 6 characters");
                return;
            }

            if (newPass !== confirmPass) {
                alert("❌ Passwords do not match");
                return;
            }

            alert("✅ Password updated successfully!");

            // ✅ CLEAR PASSWORD FORM
            inputs.forEach(input => input.value = "");
        });
    }

});

document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // SAVE NOTIFICATION PREFS
    // =========================
    const notifBtn = document.querySelectorAll(".settings-card button")[2];

    if (notifBtn) {
        notifBtn.addEventListener("click", function (e) {
            e.preventDefault();

            const notifCard = notifBtn.closest(".settings-card");
            const checkboxes = notifCard.querySelectorAll("input[type='checkbox']");

            const settings = {
                email: checkboxes[0].checked,
                sms: checkboxes[1].checked,
                orders: checkboxes[2].checked
            };

            localStorage.setItem("notificationSettings", JSON.stringify(settings));

            alert("✅ Notification preferences saved successfully!");
        });
    }

    // =========================
    // SAVE SECURITY SETTINGS
    // =========================
    const securityBtn = document.querySelectorAll(".settings-card button")[3];

    if (securityBtn) {
        securityBtn.addEventListener("click", function (e) {
            e.preventDefault();

            const securityCard = securityBtn.closest(".settings-card");
            const checkboxes = securityCard.querySelectorAll("input[type='checkbox']");

            const securitySettings = {
                twoFactorAuth: checkboxes[0].checked,
                loginAlerts: checkboxes[1].checked
            };

            localStorage.setItem("securitySettings", JSON.stringify(securitySettings));

            alert("🔐 Security settings saved successfully!");
        });
    }

});