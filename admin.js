if (sessionStorage.getItem("kaveriAdminLoggedIn") !== "true") {
    window.location.href = "admin-login.html";
}
// ========================================
// ADMIN LOGIN PROTECTION
// ========================================

if (
    sessionStorage.getItem("kaveriAdminLoggedIn")
    !== "true"
) {

    window.location.href =
        "admin-login.html";

}
// ========================================
// KAVERI HOUSE ADMIN DASHBOARD
// ========================================


// Get all orders
function getOrders() {

    return JSON.parse(
        localStorage.getItem("kaveriOrders")
    ) || [];
}


// Save all orders
function saveOrders(orders) {

    localStorage.setItem(
        "kaveriOrders",
        JSON.stringify(orders)
    );
}


// ========================================
// STATISTICS
// ========================================

function updateStatistics() {

    const orders = getOrders();

    document.getElementById("totalOrders").textContent =
        orders.length;

    document.getElementById("confirmedOrders").textContent =
        orders.filter(function(order) {
            return order.status === "confirmed";
        }).length;

    document.getElementById("preparingOrders").textContent =
        orders.filter(function(order) {
            return order.status === "preparing";
        }).length;

    document.getElementById("readyOrders").textContent =
        orders.filter(function(order) {
            return order.status === "ready";
        }).length;

    document.getElementById("deliveredOrders").textContent =
        orders.filter(function(order) {
            return order.status === "delivered";
        }).length;
}


// ========================================
// STATUS TEXT
// ========================================

function getStatusText(status) {

    if (status === "confirmed") {
        return "Confirmed";
    }

    if (status === "preparing") {
        return "Preparing";
    }

    if (status === "ready") {
        return "Ready";
    }

    if (status === "delivered") {
        return "Delivered";
    }

    if (status === "cancelled") {
        return "Cancelled";
    }

    return "Confirmed";
}


// ========================================
// LOAD ORDERS
// ========================================

function loadAdminOrders() {

    const adminOrders =
        document.getElementById("adminOrders");

    const noAdminOrders =
        document.getElementById("noAdminOrders");

    const searchValue =
        document.getElementById("searchOrders")
            .value
            .toLowerCase()
            .trim();

    const filter =
        document.getElementById("statusFilter").value;


    let orders = getOrders();


    // Newest order first
    orders.reverse();


    // Search
    if (searchValue !== "") {

        orders = orders.filter(function(order) {

            const customer =
                String(order.customerName || "")
                    .toLowerCase();

            const phone =
                String(order.phone || "")
                    .toLowerCase();

            const orderId =
                String(order.orderId || "")
                    .toLowerCase();

            return (
                customer.includes(searchValue) ||
                phone.includes(searchValue) ||
                orderId.includes(searchValue)
            );

        });

    }


    // Status filter
    if (filter !== "all") {

        orders = orders.filter(function(order) {

            return order.status === filter;

        });

    }


    adminOrders.innerHTML = "";


    // No orders
    if (orders.length === 0) {

        noAdminOrders.style.display = "block";

        return;

    }


    noAdminOrders.style.display = "none";


    // Create order cards
    orders.forEach(function(order) {

        const card =
            document.createElement("div");

        card.className =
            "admin-order-card";


        const status =
            order.status || "confirmed";


        // Items HTML
        let itemsHTML = "";


        if (order.items && order.items.length > 0) {

            order.items.forEach(function(item) {

                const quantity =
                    Number(item.quantity) || 1;

                const price =
                    Number(item.price) || 0;

                itemsHTML += `

                    <div class="admin-item">

                        <span>
                            ${item.name || "Food Item"}
                            × ${quantity}
                        </span>

                        <strong>
                            ₹${price * quantity}
                        </strong>

                    </div>

                `;

            });

        } else {

            itemsHTML = `
                <p>No items available.</p>
            `;

        }


        // Delivery / dine-in information
        let locationHTML = "";


        if (order.orderType === "dinein") {

            locationHTML = `

                <p>
                    <b>Type:</b>
                    Dine-in
                </p>

                <p>
                    <b>Table:</b>
                    ${order.table || "Not selected"}
                </p>

                <p>
                    <b>Waiter:</b>
                    ${order.waiter || "Not assigned"}
                </p>

            `;

        } else {

            locationHTML = `

                <p>
                    <b>Type:</b>
                    Home Delivery
                </p>

                <p>
                    <b>Address:</b>
                    ${order.address || "Not provided"}
                </p>

            `;

        }


        card.innerHTML = `

            <div class="admin-order-header">

                <div>

                    <h3>
                        Order #${order.orderId || "N/A"}
                    </h3>

                    <small>
                        ${order.date || ""}
                    </small>

                </div>

                <span class="
                    status-badge
                    status-${status}
                ">

                    ${getStatusText(status)}

                </span>

            </div>


            <div class="admin-order-info">

                <p>
                    <b>Customer:</b>
                    ${order.customerName || "Unknown"}
                </p>

                <p>
                    <b>Phone:</b>
                    ${order.phone || "Not provided"}
                </p>

                ${locationHTML}

            </div>


            <div class="admin-items">

                <h4>
                    Ordered Items
                </h4>

                ${itemsHTML}

            </div>


            <div class="admin-total">

                <span>
                    Total
                </span>

                <strong>
                    ₹${order.total || 0}
                </strong>

            </div>


            <div class="admin-actions">

                <select
                    class="status-select"
                    data-order-id="${order.orderId}"
                >

                    <option value="confirmed"
                        ${status === "confirmed" ? "selected" : ""}>
                        Confirmed
                    </option>

                    <option value="preparing"
                        ${status === "preparing" ? "selected" : ""}>
                        Preparing
                    </option>

                    <option value="ready"
                        ${status === "ready" ? "selected" : ""}>
                        Ready
                    </option>

                    <option value="delivered"
                        ${status === "delivered" ? "selected" : ""}>
                        Delivered
                    </option>

                    <option value="cancelled"
                        ${status === "cancelled" ? "selected" : ""}>
                        Cancelled
                    </option>

                </select>


                <button
                    class="delete-btn"
                    data-delete-id="${order.orderId}"
                >
                    Delete
                </button>

            </div>

        `;


        adminOrders.appendChild(card);

    });

}


// ========================================
// CHANGE ORDER STATUS
// ========================================

document.addEventListener(
    "change",
    function(event) {

        if (
            !event.target.classList.contains(
                "status-select"
            )
        ) {
            return;
        }


        const orderId =
            event.target.dataset.orderId;

        const newStatus =
            event.target.value;


        const orders =
            getOrders();


        orders.forEach(function(order) {

            if (
                String(order.orderId) ===
                String(orderId)
            ) {

                order.status = newStatus;

            }

        });


        saveOrders(orders);

        updateStatistics();

        loadAdminOrders();


        alert(
            "Order status updated successfully!"
        );

    }
);


// ========================================
// DELETE ORDER
// ========================================

document.addEventListener(
    "click",
    function(event) {

        if (
            !event.target.classList.contains(
                "delete-btn"
            )
        ) {
            return;
        }


        const orderId =
            event.target.dataset.deleteId;


        const confirmDelete =
            confirm(
                "Are you sure you want to delete this order?"
            );


        if (!confirmDelete) {
            return;
        }


        let orders =
            getOrders();


        orders =
            orders.filter(function(order) {

                return String(order.orderId) !==
                    String(orderId);

            });


        saveOrders(orders);


        updateStatistics();

        loadAdminOrders();


        alert(
            "Order deleted successfully!"
        );

    }
);


// ========================================
// SEARCH
// ========================================

document
    .getElementById("searchOrders")
    .addEventListener(
        "input",
        function() {

            loadAdminOrders();

        }
    );


// ========================================
// FILTER
// ========================================

document
    .getElementById("statusFilter")
    .addEventListener(
        "change",
        function() {

            loadAdminOrders();

        }
    );


// ========================================
// REFRESH
// ========================================

function refreshDashboard() {

    updateStatistics();

    loadAdminOrders();

}


document
    .getElementById("refreshBtn")
    .addEventListener(
        "click",
        refreshDashboard
    );


document
    .getElementById("refreshTopBtn")
    .addEventListener(
        "click",
        refreshDashboard
    );


// ========================================
// INITIAL LOAD
// ========================================

refreshDashboard();/* =========================================
   MY ORDERS - FIX
   ========================================= */
function renderOrders() {

    const ordersList = document.getElementById("ordersList");
    const noOrders = document.getElementById("noOrders");

    const orders =
        JSON.parse(localStorage.getItem("kaveriOrders")) || [];

    ordersList.innerHTML = "";

    if (orders.length === 0) {
        noOrders.style.display = "block";
        return;
    }

    noOrders.style.display = "none";

    orders.slice().reverse().forEach(function(order) {

        const card = document.createElement("div");

        card.className = "order-card";

        const status = order.status || "confirmed";

        let itemsHTML = "";

        if (order.items && order.items.length > 0) {

            order.items.forEach(function(item) {

                itemsHTML += `
                    <div class="order-item">
                        <span>
                            ${item.name} × ${item.quantity}
                        </span>

                        <strong>
                            ₹${item.price * item.quantity}
                        </strong>
                    </div>
                `;

            });

        }

        let typeHTML = "";

        if (order.orderType === "dinein") {

            typeHTML = `
                <p><b>Order Type:</b> Dine-in</p>
                <p><b>Table:</b> ${order.table || "Not selected"}</p>
                <p><b>Waiter:</b> ${order.waiter || "Not assigned"}</p>
            `;

        } else {

            typeHTML = `
                <p><b>Order Type:</b> Home Delivery</p>
                <p><b>Address:</b> ${order.address || "Not provided"}</p>
            `;

        }

        card.innerHTML = `

            <div class="order-card-header">

                <div>
                    <h3>
                        Order #${order.orderId}
                    </h3>

                    <small>
                        ${order.date || ""}
                    </small>
                </div>

                <span class="order-status status-${status}">
                    ${getOrderStatusText(status)}
                </span>

            </div>


            <div class="order-customer">

                <p>
                    <b>Name:</b>
                    ${order.customerName || ""}
                </p>

                <p>
                    <b>Phone:</b>
                    ${order.phone || ""}
                </p>

                ${typeHTML}

            </div>


            <div class="order-items">

                <h4>Items</h4>

                ${itemsHTML}

            </div>


            <div class="order-total">

                <span>Total</span>

                <strong>
                    ₹${order.total || 0}
                </strong>

            </div>


            <div class="order-status-area">

                <span>
                    Status:
                </span>

                <strong>
                    ${getOrderStatusText(status)}
                </strong>

            </div>


            ${
                status !== "delivered" &&
                status !== "cancelled"
                ?
                `
                <button
                    class="cancel-order-btn"
                    data-order-id="${order.orderId}"
                >
                    Cancel Order
                </button>
                `
                :
                ""
            }

        `;

        ordersList.appendChild(card);

    });
}
function getOrderStatusText(status) {

    if (status === "confirmed") {
        return "Confirmed";
    }

    if (status === "preparing") {
        return "Preparing";
    }

    if (status === "ready") {
        return "Ready";
    }

    if (status === "delivered") {
        return "Delivered";
    }

    if (status === "cancelled") {
        return "Cancelled";
    }

    return "Confirmed";
}
setInterval(function() {

    if (document.getElementById("orders")) {
        renderOrders();
    }

}, 2000);
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        sessionStorage.removeItem("kaveriAdminLoggedIn");
        window.location.href = "admin-login.html";
    });
}