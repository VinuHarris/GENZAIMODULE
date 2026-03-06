const productForm = document.getElementById('productForm');
const statusMessage = document.getElementById('statusMessage');
const submitBtn = document.getElementById('submitBtn');

productForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Disable button & show processing state
    submitBtn.disabled = true;
    submitBtn.innerText = "Processing...";
    statusMessage.innerText = "Generating AI preview, please wait...";

    try {
        const formData = new FormData(productForm);

        const response = await fetch('http://localhost:5000/api/products', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Something went wrong");
        }

        // Success
        statusMessage.innerText = "✅ Product created successfully!";
        productForm.reset();

    } catch (error) {
        console.error("Upload Error:", error);
        statusMessage.innerText = "❌ Failed to create product. Try again.";
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = "Generate & Save Product";
    }
});