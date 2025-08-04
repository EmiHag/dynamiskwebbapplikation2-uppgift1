document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault()
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;

    // Begäran till API:et för att hämta användardata
    fetch('https://artificial-guru.github.io/students.json')
    .then(response => response.json())
    .then(data => {
        let user = data.find(user => user.login.username === username && user.login.password === password);
        if (user) {
            window.location.href = 'kursI.html';
        } else {
            alert ('Fel användarnamn eller lösenord. Försök igen.');
        }
    })
});

