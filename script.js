
// ========================================
// KAVERI HOUSE - MAIN JAVASCRIPT
// ========================================


// ========================================
// NAVIGATION
// ========================================

var homebtn = document.getElementById("homebtn");
var homeletter = document.getElementById("homeletter");
var menubtn = document.getElementById("menubtn");
var aboutbtn = document.getElementById("aboutbtn");
var reviewbtn = document.getElementById("reviewbtn");
var viewbtn = document.getElementById("viewbtn");
var ourbtn = document.getElementById("our");
var adminLoginBtn = document.getElementById("adminLoginBtn")


adminLoginBtn.onclick = function () {
    window.location.href = "admin-login.html";
};

function scrollToSection(id) {
    var section = document.getElementById(id);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }
}

homebtn.onclick = function () {
    scrollToSection("home");
};

homeletter.onclick = function () {
    scrollToSection("home");
};

menubtn.onclick = function () {
    scrollToSection("menu");
};

aboutbtn.onclick = function () {
    scrollToSection("about");
};

reviewbtn.onclick = function () {
    scrollToSection("review");
};

viewbtn.onclick = function () {
    scrollToSection("menu");
};

ourbtn.onclick = function () {
    scrollToSection("about");
};

var ordersbtn = document.getElementById("ordersbtn");
ordersbtn.onclick = function () {
    scrollToSection("orders");
};
// ========================================
// MENU CARD FADE-IN ANIMATION
// ========================================

var containers = document.querySelectorAll(".container1");

var observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }

    });

}, {
    threshold: 0.2
});

containers.forEach(function (container) {
    observer.observe(container);
});


// ========================================
// REVIEW FADE-IN ANIMATION
// ========================================

var reviews = document.querySelectorAll(".review-box");

var observer1 = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show1");
        } else {
            entry.target.classList.remove("show1");
        }

    });

}, {
    threshold: 0.2
});

reviews.forEach(function (review) {
    observer1.observe(review);
});


// ========================================
// GREEN ABOUT BOX ANIMATION
// ========================================

var green = document.querySelectorAll(".green1");

var observer2 = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show3");
        } else {
            entry.target.classList.remove("show3");
        }

    });

}, {
    threshold: 0.2
});

green.forEach(function (element) {
    observer2.observe(element);
});


// ========================================
// HERO IMAGE ANIMATION
// ========================================

var imgcontext = document.querySelectorAll(".photo-container");

var observer3 = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show4");
        } else {
            entry.target.classList.remove("show4");
        }

    });

}, {
    threshold: 0.2
});

imgcontext.forEach(function (element) {
    observer3.observe(element);
});


// ========================================
// NAVBAR ENTRY ANIMATION
// ========================================

var fade = document.querySelector(".nav1");

setTimeout(function () {

    if (fade) {
        fade.classList.add("show5");
    }

}, 100);



// Cart data
var cart = JSON.parse(localStorage.getItem("kaveriCart")) || [];
function saveCart() {
    localStorage.setItem("kaveriCart", JSON.stringify(cart));
}

// Cart elements
var cartItemsContainer = document.getElementById("cart-items");
var cartNumber = document.getElementById("cartnumber");

var cartbtn = document.getElementById("cartbtn");
var cartview = document.getElementById("cartView1");
var cartclose = document.getElementById("closebtn");
var blur1 = document.getElementById("blur");


// ========================================
// ADD FOOD TO CART
// ========================================

var buttons = document.querySelectorAll(".btn4");

buttons.forEach(function (button) {

    button.onclick = function () {

        // Find the food card
        var food = button.closest(".container1");

        if (!food) {
            return;
        }


        // Get food name
        var foodname = food.querySelector("h2").textContent.trim();


        // Get food price
        var priceText = food.querySelector(".price1").textContent.trim();


        // Convert price text to number
        var price = parseInt(
            priceText.replace(/[^\d]/g, "")
        );


        // Check whether item already exists
        var existingItem = cart.find(function (item) {
            return item.name === foodname;
        });


        if (existingItem) {

            // Increase quantity
            existingItem.quantity++;

        } else {

            // Add new item
            cart.push({
                name: foodname,
                price: price,
                quantity: 1
            });

        }


        // Update cart
        renderCart();


        // Button animation
        button.style.transform = "scale(1.1)";
        button.style.backgroundColor = "green";
        button.textContent = "ADDED ✓";


        setTimeout(function () {

            button.style.transform = "scale(1)";
            button.style.backgroundColor = "";
            button.textContent = "ADD+";

        }, 700);

    };

});


// ========================================
// DISPLAY CART
// ========================================

function renderCart() {

    // Clear current cart
    cartItemsContainer.innerHTML = "";


    // Calculate total quantity
    var totalQuantity = 0;

    cart.forEach(function (item) {

        totalQuantity += item.quantity;

    });


    // Update cart number
    cartNumber.textContent = totalQuantity;


    // Empty cart
    if (cart.length === 0) {

        cartItemsContainer.innerHTML = "";

        updateCartSummary();

        return;
    }


    // Create each cart item
    cart.forEach(function (item, index) {

        var cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");


        cartItem.innerHTML = `

            <div style="display:flex; justify-content:space-between; align-items:center;">

                <div>

                    <h3>${item.name}</h3>

                    <p>₹${item.price} × ${item.quantity}</p>

                </div>

                <button 
                    class="remove-item"
                    data-index="${index}"
                    style="
                        border:none;
                        background:none;
                        color:#a33b49;
                        cursor:pointer;
                        font-size:18px;
                    "
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>


            <div style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                margin-top:10px;
            ">

                <div>

                    <button 
                        class="quantity-btn decrease"
                        data-index="${index}"
                        style="
                            width:28px;
                            height:28px;
                            border:none;
                            border-radius:5px;
                            background:#7A1F2B;
                            color:white;
                            cursor:pointer;
                        "
                    >
                        −
                    </button>


                    <span style="
                        margin:0 10px;
                        font-weight:bold;
                    ">
                        ${item.quantity}
                    </span>


                    <button 
                        class="quantity-btn increase"
                        data-index="${index}"
                        style="
                            width:28px;
                            height:28px;
                            border:none;
                            border-radius:5px;
                            background:#7A1F2B;
                            color:white;
                            cursor:pointer;
                        "
                    >
                        +
                    </button>

                </div>


                <strong>
                    ₹${item.price * item.quantity}
                </strong>

            </div>

        `;


        cartItemsContainer.appendChild(cartItem);

    });


    // Add quantity button events
    addCartButtonEvents();


    // Update totals
    updateCartSummary();

}


// ========================================
// CART BUTTON EVENTS
// ========================================

function addCartButtonEvents() {

    // Increase quantity
    var increaseButtons =
        document.querySelectorAll(".increase");


    increaseButtons.forEach(function (button) {

        button.onclick = function () {

            var index = Number(
                button.dataset.index
            );

            cart[index].quantity++;

            renderCart();

        };

    });


    // Decrease quantity
    var decreaseButtons =
        document.querySelectorAll(".decrease");


    decreaseButtons.forEach(function (button) {

        button.onclick = function () {

            var index = Number(
                button.dataset.index
            );


            if (cart[index].quantity > 1) {

                cart[index].quantity--;

            } else {

                cart.splice(index, 1);

            }


            renderCart();

        };

    });


    // Remove item
    var removeButtons =
        document.querySelectorAll(".remove-item");


    removeButtons.forEach(function (button) {

        button.onclick = function () {

            var index = Number(
                button.dataset.index
            );


            cart.splice(index, 1);


            renderCart();

        };

    });

}


// ========================================
// CART TOTAL CALCULATION
// ========================================

function updateCartSummary() {

    var subtotal = 0;


    cart.forEach(function (item) {

        subtotal += item.price * item.quantity;

    });


    // 5% service/tax charge
    var charges = Math.round(subtotal * 0.05);


    var total = subtotal + charges;


    // Find summary elements
    var summaryNumbers =
        document.querySelectorAll(".items-number");


    if (summaryNumbers.length >= 3) {

        // Items
        summaryNumbers[0].textContent =
            "₹" + subtotal;


        // Charges
        summaryNumbers[1].textContent =
            "₹" + charges;


        // Total
        summaryNumbers[2].textContent =
            "₹" + total;

    }


    // Empty cart message
    var emptyMessage =
        document.querySelector(".empty");


    if (emptyMessage) {

        if (cart.length === 0) {

            emptyMessage.style.display = "block";

        } else {

            emptyMessage.style.display = "none";

        }

    }

}


// ========================================
// OPEN CART
// ========================================

cartbtn.onclick = function () {

    cartview.style.display = "block";
    blur1.style.display = "block";

};


// ========================================
// CLOSE CART
// ========================================

cartclose.onclick = function () {

    cartview.style.display = "none";
    blur1.style.display = "none";

};


// ========================================
// CLICK OUTSIDE CART
// ========================================

blur1.onclick = function () {

    cartview.style.display = "none";
    blur1.style.display = "none";

};


// ========================================
// ESC KEY CLOSE CART
// ========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        cartview.style.display = "none";
        blur1.style.display = "none";

    }

});


// ========================================
// INITIAL CART
// ========================================

renderCart();/* =========================
   CHECKOUT SYSTEM
========================= */

var checkoutBtn = document.getElementById("checkoutBtn");
var checkoutOverlay = document.getElementById("checkoutOverlay");
var closeCheckout = document.getElementById("closeCheckout");

var checkoutForm = document.getElementById("checkoutForm");

var dineInSection = document.getElementById("dineInSection");
var deliverySection = document.getElementById("deliverySection");

var tableButtons = document.querySelectorAll(".table-btn");

var selectedTable = null;

var waiterNames = [
    "Arun",
    "Kumar",
    "Priya",
    "Meena"
];

var assignedWaiter =
    waiterNames[Math.floor(Math.random() * waiterNames.length)];


/* OPEN CHECKOUT */

checkoutBtn.addEventListener("click", function () {

    if (cart.length === 0) {
        alert("Your cart is empty. Please add some food first.");
        return;
    }

    checkoutOverlay.style.display = "flex";

    renderCheckoutSummary();

    document.getElementById("assignedWaiter").textContent =
        assignedWaiter;
});


/* CLOSE CHECKOUT */

closeCheckout.addEventListener("click", function () {
    checkoutOverlay.style.display = "none";
});


/* CHANGE ORDER TYPE */

var orderTypeInputs =
    document.querySelectorAll('input[name="orderType"]');

orderTypeInputs.forEach(function (input) {

    input.addEventListener("change", function () {

        if (this.value === "dinein") {

            dineInSection.style.display = "block";
            deliverySection.style.display = "none";

            document.getElementById(
                "deliveryAddress"
            ).required = false;

        } else {

            dineInSection.style.display = "none";
            deliverySection.style.display = "block";

            document.getElementById(
                "deliveryAddress"
            ).required = true;

            selectedTable = null;

            tableButtons.forEach(function (btn) {
                btn.classList.remove("selected");
            });

            document.getElementById(
                "checkoutTable"
            ).textContent = "Not required";
        }

    });

});


/* TABLE SELECTION */

tableButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        tableButtons.forEach(function (btn) {
            btn.classList.remove("selected");
        });

        this.classList.add("selected");

        selectedTable = this.dataset.table;

        document.getElementById(
            "selectedTable"
        ).textContent =
            "Table " + selectedTable + " selected";

        document.getElementById(
            "checkoutTable"
        ).textContent =
            "Table " + selectedTable;

    });

});


/* CHECKOUT SUMMARY */

function renderCheckoutSummary() {

    var summary =
        document.getElementById("checkoutSummary");

    summary.innerHTML = "";

    var subtotal = 0;

    cart.forEach(function (item) {

        var itemTotal =
            item.price * item.quantity;

        subtotal += itemTotal;

        var row =
            document.createElement("div");

        row.className =
            "checkout-summary-item";

        row.innerHTML = `
            <span>
                ${item.name}
                × ${item.quantity}
            </span>

            <strong>
                ₹${itemTotal}
            </strong>
        `;

        summary.appendChild(row);

    });

    var charge = subtotal * 0.05;

    var total = subtotal + charge;

    var chargeRow =
        document.createElement("div");

    chargeRow.className =
        "checkout-summary-item";

    chargeRow.innerHTML = `
        <span>Service Charge (5%)</span>
        <strong>₹${Math.round(charge)}</strong>
    `;

    summary.appendChild(chargeRow);

    document.getElementById(
        "checkoutTotal"
    ).textContent =
        "₹" + Math.round(total);

}


/* PLACE ORDER */

checkoutForm.addEventListener("submit", function (event) {

    event.preventDefault();

    var customerName =
        document.getElementById("customerName").value.trim();

    var customerPhone =
        document.getElementById("customerPhone").value.trim();

    localStorage.setItem(
        "kaveriCustomerPhone"
        , customerPhone
    );

    var orderType =
        document.querySelector(
            'input[name="orderType"]:checked'
        ).value;


    /* REQUIRE TABLE */

    if (orderType === "dinein" && !selectedTable) {

        alert("Please select a table.");

        return;
    }


    /* REQUIRE ADDRESS */

    if (orderType === "delivery") {

        var address =
            document.getElementById(
                "deliveryAddress"
            ).value.trim();

        if (!address) {

            alert("Please enter your delivery address.");

            return;
        }

    }


    /* CALCULATE TOTAL */

    var subtotal = 0;

    cart.forEach(function (item) {

        subtotal +=
            item.price * item.quantity;

    });

    var charge = subtotal * 0.05;

    var total =
        Math.round(subtotal + charge);


    /* CREATE ORDER ID */

    var orderId =
        "KH" +
        Date.now().toString().slice(-6);
    var order = {
        orderId: orderId,
        customerName: customerName,
        phone: customerPhone,
        status: "confirmed",
        orderType: orderType,

        table: orderType === "dinein"
            ? selectedTable
            : null,

        address: orderType === "delivery"
            ? document.getElementById("deliveryAddress").value.trim()
            : null,

        waiter: assignedWaiter,
        items: cart,
        total: total,
        payment: "Cash",
        date: new Date().toLocaleString()
    };

    localStorage.setItem(
        "kaveriHouseLastOrder",
        JSON.stringify(order)
    );


    // SAVE ORDER HISTORY
    let orderHistory =
        JSON.parse(localStorage.getItem("kaveriOrders")) || [];

    orderHistory.push(order);

    localStorage.setItem(
        "kaveriOrders",
        JSON.stringify(orderHistory)
    );

    console.log("ORDER HISTORY SAVED:", orderHistory);


    /* SHOW SUCCESS */

    document.getElementById(
        "orderId"
    ).textContent = orderId;

    document.getElementById(
        "successCustomer"
    ).textContent = customerName;

    document.getElementById(
        "successType"
    ).textContent =
        orderType === "dinein"
            ? "Dine-in"
            : "Home Delivery";

    document.getElementById(
        "successWaiter"
    ).textContent = assignedWaiter;

    document.getElementById(
        "successTotal"
    ).textContent = "₹" + total;


    if (orderType === "dinein") {

        document.getElementById(
            "successTable"
        ).textContent =
            "Table " + selectedTable;

        document.getElementById(
            "successTableRow"
        ).style.display = "flex";

    } else {

        document.getElementById(
            "successTableRow"
        ).style.display = "none";

    }


    checkoutOverlay.style.display = "none";

    document.getElementById(
        "successOverlay"
    ).style.display = "flex";

});


/* CLOSE SUCCESS */

document.getElementById(
    "successClose"
).addEventListener("click", function () {

    document.getElementById(
        "successOverlay"
    ).style.display = "none";


    /* CLEAR CART */

    cart = [];

    renderCart();


    /* RESET FORM */

    checkoutForm.reset();

    selectedTable = null;

    tableButtons.forEach(function (btn) {
        btn.classList.remove("selected");
    });

    dineInSection.style.display = "block";
    deliverySection.style.display = "none";

    document.getElementById(
        "selectedTable"
    ).textContent =
        "Please select a table";

});
// ================= MY ORDERS =================
function renderOrders() {

    var orders =
        JSON.parse(localStorage.getItem("kaveriOrders")) || [];

    var currentPhone =
        localStorage.getItem("kaveriCustomerPhone") || "";

    orders = orders.filter(function (order) {
        return String(order.phone || "").trim() ===
            String(currentPhone).trim();
    });

    var ordersList =
        document.getElementById("ordersList");

    var noOrders =
        document.getElementById("noOrders");

    ordersList.innerHTML = "";

    if (orders.length === 0) {
        noOrders.style.display = "block";
        return;
    }

    noOrders.style.display = "none";

    orders.reverse().forEach(function (order) {

        var status = order.status || "confirmed";
        var isCancelled = status === "cancelled";
        var itemsHTML = "";

        order.items.forEach(function (item) {

            itemsHTML += `
                <div class="order-item">
                    <span>
                        ${item.name} × ${item.quantity}
                    </span>
                    <span>
                        ₹${item.price * item.quantity}
                    </span>
                </div>
            `;

        });

        ordersList.innerHTML += `
            <div class="order-card">

                <div class="order-card-header">

                    <div>
                        <h3>Order #${order.orderId}</h3>
                        <div class="order-date">
                            ${order.date}
                        </div>
                        <div class="order-status-box">

    <span class="order-status status-${status}">
        ${status.toUpperCase()}
    </span>
    ${
    isCancelled
    ? `
        <div class="cancelled-message">
            This order has been cancelled.
        </div>
    `
    : `
        <div class="order-progress">

            <span class="${status === "confirmed" || status === "preparing" || status === "ready" || status === "delivered" ? "active" : ""}">
                Confirmed
            </span>

            <span class="${status === "preparing" || status === "ready" || status === "delivered" ? "active" : ""}">
                Preparing
            </span>

            <span class="${status === "ready" || status === "delivered" ? "active" : ""}">
                Ready
            </span>

            <span class="${status === "delivered" ? "active" : ""}">
                Delivered
            </span>

        </div>
    `
}

</div>

                <div class="order-details">

                    <strong>Customer:</strong>
                    ${order.customerName}

                    <br>

                    <strong>Phone:</strong>
                    ${order.phone}

                    <br>

                    <strong>Order Type:</strong>
                    ${order.orderType}

                </div>

                <div class="order-items">
                    ${itemsHTML}
                </div>

                <div class="order-total">

                    <span>Total</span>

                    <span>
                        ₹${order.total}
                    </span>

                </div>

                ${status === "confirmed"
                ? `
                        <button
                            class="cancel-order-btn"
                            data-order-id="${order.orderId}">
                            Cancel Order
                        </button>
                    `
                : ""
            }

            </div>
        `;

    });
}
renderOrders();
// ========================================
// AUTO REFRESH MY ORDERS
// ========================================

setInterval(function () {

    if (document.getElementById("ordersList")) {
        renderOrders();
    }

}, 3000);