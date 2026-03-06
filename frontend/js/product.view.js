const productList = document.getElementById('productList');
const loadingMessage = document.getElementById('loadingMessage');

async function loadProducts() {
    try {
        const products = await TryOnAPI.getAllProducts();

        loadingMessage.style.display = "none";

        if (products.length === 0) {
            productList.innerHTML = "<p>No products available.</p>";
            return;
        }

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = "product-card";

            card.innerHTML = `
                <img src="${product.model_preview_url || product.flat_image_url}" class="product-image" />
                <h3>${product.name}</h3>
                <p>₹ ${product.price}</p>
                <p class="description">${product.description}</p>
            `;

            productList.appendChild(card);
        });

    } catch (error) {
        console.error("Product Load Error:", error);
        loadingMessage.innerText = "Failed to load products.";
    }
}

loadProducts();