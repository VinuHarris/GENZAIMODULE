const API_BASE = "http://localhost:5000/api";

const TryOnAPI = {

    async getAllProducts() {
        const response = await fetch(`${API_BASE}/products`);
        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }
        return response.json();
    }

};