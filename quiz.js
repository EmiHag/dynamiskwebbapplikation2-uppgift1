// Funktion för att hämta och visa quiz
function fetchAndDisplayQuiz() {
    const quizUri = "https://artificial-guru.github.io/quiz.json";
    fetch(quizUri)
        .then(response => response.json())
        .then(data => displayQuiz(data))
        .catch(error => console.error("Fetch error:", error));
}

// Funktion för att visa quizfrågor och svarsalternativ
function displayQuiz(quizData) {
    const quizContainer = document.getElementById("quiz-container");

    // Loopa igenom varje fråga i quizen
    quizData.forEach((question, index) => {
        // Skapa en ny div för varje fråga
        const questionDiv = document.createElement("div");
        questionDiv.classList.add("question");

        // Lägg till frågetexten i div-elementet
        const questionText = document.createElement("p");
        questionText.textContent = `${index + 1}. ${question.question}`; // Lägg till frågnummer
        questionDiv.appendChild(questionText);

        // Skapa en ul-lista för svarsalternativen
        const optionsList = document.createElement("ul");

        // Slå ihop det korrekta svaret med de inkorrekta svaren för att skapa en blandad lista
        const allOptions = [question.correct_answer, ...question.incorrect_answers];
        const shuffledOptions = shuffleArray(allOptions);

        // Loopa igenom varje svarsalternativ för frågan
        shuffledOptions.forEach(option => {
            // Skapa en ny li för varje svarsalternativ
            const optionItem = document.createElement("li");

            // Lägg till svarsalternativet i li-elementet
            optionItem.textContent = option;

            // Lägg till li-elementet till ul-listan
            optionsList.appendChild(optionItem);
        });

        // Lägg till ul-listan med svarsalternativ till fråge-div-elementet
        questionDiv.appendChild(optionsList);

        // Lägg till fråge-div-elementet till huvudquiz-container
        quizContainer.appendChild(questionDiv);
    });
}

// Funktion för att blanda en array 
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Anropa funktionen för att hämta och visa quiz när sidan har laddats
window.addEventListener('DOMContentLoaded', fetchAndDisplayQuiz);
