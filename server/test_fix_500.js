const axios = require('axios');

async function testSubmission() {
    try {
        const payload = {
            templateId: "60d5ecb8b487343512345678", // Dummy ID
            userId: "60d5ecb8b487343587654321", // Dummy ID 
            answers: {
                "Prueba": "Valor"
            }
        };

        const response = await axios.post('http://localhost:3001/api/submissions', payload);
        console.log('Status:', response.status);
        console.log('Data:', response.data);
    } catch (error) {
        console.error('Error:', error.response ? error.response.status : error.message);
        if (error.response) {
            console.error('Response Data:', error.response.data);
        }
    }
}

testSubmission();
