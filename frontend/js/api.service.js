const API_BASE_URL = 'http://localhost:5000/api';

const apiService = {
// A helper to handle standard GET requests
async get(endpoint) {
    try {
        const response = await fetch(API_BASE_URL + endpoint);
        return await response.json();
    } catch (error) {
        console.error('API GET Error:', error);
        throw error;
    }
},

async post(endpoint, data, isFormData = false) {
    try {
        const options = {
            method: 'POST',
            body: isFormData ? data : JSON.stringify(data)
        };

        if (!isFormData) {
            options.headers = { 'Content-Type': 'application/json' };
        }

        const response = await fetch(API_BASE_URL + endpoint, options);
        return await response.json();
    } catch (error) {
        console.error('API POST Error:', error);
        throw error;
    }
}
};