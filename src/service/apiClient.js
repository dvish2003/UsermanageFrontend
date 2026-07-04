// service/apiClient.js

const BASE_URL = "http://127.0.0.1:8000/api";

/**
 * Core API request handler
 */
export const apiClient = async (endpoint, method = "GET", data = null) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: data ? JSON.stringify(data) : undefined,
    });

    const result = await response.json();

    // handle backend errors
    if (!response.ok) {
      throw new Error(result.message || "Something went wrong");
    }

    return result;
  } catch (error) {
    console.error("API Error:", error.message);
    throw error;
  }
};

