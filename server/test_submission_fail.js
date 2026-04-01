
const submission = {
    templateId: '6977a9cd496d52833fbcfab0',
    // userId: '...', // MISSING USER ID
    answers: {
        "Consulta": "Generada por test script"
    }
};

fetch('http://localhost:3001/api/submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(submission)
})
    .then(res => res.json().then(data => ({ status: res.status, body: data })))
    .then(console.log)
    .catch(console.error);
