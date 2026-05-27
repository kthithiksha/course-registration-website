const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Sends a registration request to the backend Express server
 * @param {Object} formData 
 * @returns {Promise<Object>}
 */
export const registerForCourse = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Registration failed. Please check inputs and try again.');
    }

    return result;
  } catch (error) {
    console.error('❌ API Service error during registration:', error.message);
    throw error;
  }
};
