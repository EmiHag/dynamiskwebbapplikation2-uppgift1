let courseData = [];
function processData(courses) {
    const outputElement = document.getElementById("courses");
    const template = document.getElementById("template-courses");
    
    // Töm outputElement explicit
    outputElement.innerHTML = "";

    for (let course of courses) {
        let clone = template.content.cloneNode(true);

      
        clone.querySelector(".courseName").textContent = course.courseName;
        clone.querySelector(".school").textContent = course.school;
        clone.querySelector(".credit").textContent = course.credit;
        clone.querySelector(".startWeek").textContent = course.startWeek;
        clone.querySelector(".endWeek").textContent = course.endWeek;
        outputElement.appendChild(clone);

    }
}
const uri = "https://artificial-guru.github.io/courses.json";
fetch(uri)
    .then(response => response.json())
    .then(data => processData(data))
    .catch(error => console.error("Fetch error:", error));

// Hitta knappen i DOM
const quizButton = document.getElementById("quizButton");

// Lägg till en händelselyssnare för knappen
quizButton.addEventListener("click", function() {
    // Navigera till den andra sidan när knappen klickas på
    window.location.href = "quiz.html"; // Ändra "quiz.html" till den faktiska filvägen till den andra sidan
});