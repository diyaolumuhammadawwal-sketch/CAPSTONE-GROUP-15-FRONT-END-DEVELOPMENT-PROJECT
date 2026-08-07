// api.js - Universal API Request Driver for NexTicket
const API_BASE_URL = 'http://localhost:5000'; // Replace with your live backend server URL

async function apiRequest(endpoint, method = 'GET', data = null) {
    const headers = {
        'Content-Type': 'application/json',
    };

    const token = localStorage.getItem('authToken');
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
        method,
        headers,
    };

    if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
        config.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        
        if (response.status === 204) return null;

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || `API Error: ${response.statusText}`);
        }

        return result;
    } catch (error) {
        console.error(`API Request Failed [${method} ${endpoint}]:`, error);
        throw error;
    }
}
