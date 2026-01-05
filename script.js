const productList = document.getElementById('productList');
const productForm = document.getElementById('productForm');

// 1. Fetch and Display Products 
async function fetchProducts() {
    const response = await fetch('http://localhost:5000/api/products');
    const products = await response.json();
    
    productList.innerHTML = ''; // Clear list
    products.forEach(p => {
        const div = document.createElement('div');
        div.className = 'product-item';
        div.innerHTML = `
            <span>${p.name} - $${p.price}</span>
            <button onclick="deleteProduct('${p._id}')">Delete</button>
        `;
        productList.appendChild(div);
    });
}

// 2. Add a New Product [cite: 50]
productForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const price = document.getElementById('price').value;

    await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price })
    });

    productForm.reset();
    fetchProducts(); // Refresh list
});

// 3. DELETE function (The missing piece)
async function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        try {
            const response = await fetch(`http://localhost:5000/api/products/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchProducts(); // Refresh list after successful deletion
            } else {
                alert("Failed to delete the product.");
            }
        } catch (error) {
            console.error("Error deleting product:", error);
        }
    }
}

// Initial load
fetchProducts();