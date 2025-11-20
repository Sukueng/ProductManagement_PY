const API_URL = "http://127.0.0.1:5000/getproduct";

// Load products on page start
window.onload = function() {
    loadProducts();
}

function loadProducts() {
    console.log("JS Loaded!");
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            console.log("API Response:", data);

            let tableBody = document.getElementById("productTable");
            tableBody.innerHTML = "";  // clear table

            data.forEach(item => {
                let row = `
                    <tr>
                        <td>${item.id}</td>
                        <td>${item.product}</td>
                        <td>${item.qty || "-"}</td>
                        <td>${item.name}</td>
                        <td>
                        <button class="btn btn-primary btn-sm" onclick="openEditPopup('${item.id}', '${item.product}', '${item.qty}', '${item.name}')">
                                Edit
                        </button>

                            <button class="btn btn-danger btn-sm" onclick="deleteProduct('${item.id}')">Delete</button>
                        </td>
                    </tr>
                `;
                tableBody.innerHTML += row;
            });
        })
        .catch(error => {
            console.error("Error:", error);
        });
}


function saveProduct() {
    let name = document.getElementById("custName").value;
    let product = document.getElementById("productSelect").value;
    let qty = document.getElementById("qty").value;

    let payload = {
        name: name,
        product: product,
        qty: qty
    };

    fetch("http://127.0.0.1:5000/addproduct", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    })
    .then(response => response.json())
    .then(result => {
        console.log("API Response:", result);

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('newProductModal'));
        modal.hide();

        // Reload table
        loadProducts();
    })
    .catch(err => console.error("Error:", err));
}


function updateProduct() {
    let payload = {
        id: document.getElementById("edit_id").value,
        name: document.getElementById("edit_name").value,
        product: document.getElementById("edit_product").value,
        qty: document.getElementById("edit_qty").value
    };

    fetch("http://127.0.0.1:5000/updateproduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(result => {
        console.log("Update Response:", result);
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('editProductModal'));
        modal.hide();

        // Reload table
        loadProducts();
    })
    .catch(err => console.error("Error:", err));
}


function deleteProduct(id) {
    let payload = {
        id:id
    };

    fetch("http://127.0.0.1:5000/deleteproduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(result => {
        console.log("Update Response:", result);
        // Reload table
        loadProducts();
    })
    .catch(err => console.error("Error:", err));
}



function openEditPopup(id, product, qty, name) {
    document.getElementById("edit_id").value = id;
    document.getElementById("edit_name").value = name;
    document.getElementById("edit_product").value = product;
    document.getElementById("edit_qty").value = qty;

    let modal = new bootstrap.Modal(document.getElementById("editProductModal"));
    modal.show();
}



