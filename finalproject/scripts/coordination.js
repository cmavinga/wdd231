const currentYear = document.getElementById("currentyear");
currentYear.textContent = new Date().getFullYear();
const lastModifiedParagraph = document.getElementById("lastModified");
lastModifiedParagraph.textContent = "Last Modified: " + document.lastModified;

const hamButton = document.querySelector("#ham-btn");
const navLinks = document.querySelector(".nav-links");

hamButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

let instituteData = [];
let seminaryData = [];

async function loadProgramData() {
    try {
        const response = await fetch("data/programs.json");

        if (!response.ok) {
            throw new Error("Unable to load data");
        }

        const data = await response.json();

        instituteData = data.institutes;
        seminaryData = data.seminaries;

        renderTable(instituteData, "instituteTable", "Institute");
        renderTable(seminaryData, "seminaryTable", "Seminary");

        displayResults();

    } catch (error) {
        console.error(error);
    }
}

loadProgramData();

function displayResults() {

    let biggestEnrollmentInstitute = instituteData[0];
    for (let i = 1; i < instituteData.length; i++) {
    if (instituteData[i].enrolled > biggestEnrollmentInstitute.enrolled) {
    biggestEnrollmentInstitute = instituteData[i];
    }
    }
    // console.log("Biggest Enrollment:", biggestEnrollmentInstitute);


    let lowestEnrollmentInstitute = instituteData[0];
    for (let i = 1; i < instituteData.length; i++) {
    if (instituteData[i].enrolled < lowestEnrollmentInstitute.enrolled) {
    lowestEnrollmentInstitute = instituteData[i];
    }
    }
    // console.log("lowest Enrollment:", lowestEnrollmentInstitute);


    let highestRetentionInstitute = instituteData[0];
    for (let i = 1; i < instituteData.length; i++) {
    if (instituteData[i].retention > highestRetentionInstitute.retention) {
    highestRetentionInstitute = instituteData[i];
    }
    }
    // console.log("Highest Retention:", highestRetentionInstitute);


    let lowestRetentionInstitute = instituteData[0];
    for (let i = 1; i < instituteData.length; i++) {
    if (instituteData[i].retention < lowestRetentionInstitute.retention) {
    lowestRetentionInstitute = instituteData[i];
    }
    }
    // console.log("Lowest Retention:", lowestRetentionInstitute);


    let biggestEnrollmentSeminary = seminaryData[0];
    for (let i = 1; i < seminaryData.length; i++) {
    if (seminaryData[i].enrolled > biggestEnrollmentSeminary.enrolled) {
    biggestEnrollmentSeminary = seminaryData[i];
    }
    }
    // console.log("Biggest Enrollment:", biggestEnrollmentSeminary);


    let lowestEnrollmentSeminary = seminaryData[0];
    for (let i = 1; i < seminaryData.length; i++) {
    if (seminaryData[i].enrolled < lowestEnrollmentSeminary.enrolled) {
    lowestEnrollmentSeminary = seminaryData[i];
    }
    }
    // console.log("lowest Enrollment:", lowestEnrollmentSeminary);


    let highestRetentionSeminary = seminaryData[0];
    for (let i = 1; i < seminaryData.length; i++) {
    if (seminaryData[i].retention > highestRetentionSeminary.retention) {
    highestRetentionSeminary = seminaryData[i];
    }
    }
    // console.log("Highest Retention:", highestRetentionSeminary);


    let lowestRetentionSeminary = seminaryData[0];
    for (let i = 1; i < seminaryData.length; i++) {
    if (seminaryData[i].retention < lowestRetentionSeminary.retention) {
    lowestRetentionSeminary = seminaryData[i];
    }
    }
    // console.log("Lowest Retention:", lowestRetentionSeminary);


    const resultsDiv = document.getElementById("results");
    if (resultsDiv) {
    resultsDiv.innerHTML = `
    <p><strong>Biggest Enrollment (Institute):</strong> ${biggestEnrollmentInstitute.name} with ${biggestEnrollmentInstitute.enrolled} students</p>
    <p><strong>Lowest Enrollment (Institute):</strong> ${lowestEnrollmentInstitute.name} with ${lowestEnrollmentInstitute.enrolled} students</p>
    <p><strong>Highest Retention (Institute):</strong> ${highestRetentionInstitute.name} with ${highestRetentionInstitute.retention} %</p>
    <p><strong>Lowest Retention (Institute):</strong> ${lowestRetentionInstitute.name} with ${lowestRetentionInstitute.retention} %</p>
    <p><strong>Biggest Enrollment (Seminary):</strong> ${biggestEnrollmentSeminary.name} with ${biggestEnrollmentSeminary.enrolled} students</p>
    <p><strong>Lowest Enrollment (Seminary):</strong> ${lowestEnrollmentSeminary.name} with ${lowestEnrollmentSeminary.enrolled} students</p>
    <p><strong>Highest Retention (Seminary):</strong> ${highestRetentionSeminary.name} with ${highestRetentionSeminary.retention} %</p>
    <p><strong>Lowest Retention (Seminary):</strong> ${lowestRetentionSeminary.name} with ${lowestRetentionSeminary.retention} %</p>
    `;
    }
}

function renderTable(dataArray, divId, title) {
    const container = document.getElementById(divId);

    if (!container) {
        return;
    }


    let tableHTML = `
    <table>
    <thead>
    <tr>
    <th>${title}</th>
    <th>Enrolled</th>
    <th>Attending</th>
    <th>Potential</th>
    <th>Retention (%)</th>
    </tr>
    </thead>
    <tbody>
    `;

    for (let item of dataArray) {
        tableHTML += `
         <tr>
    <td>${item.name}</td>
    <td>${item.enrolled}</td>
    <td>${item.attending}</td>
    <td>${item.potential}</td>
    <td>${item.retention}</td>
    </tr>
    `;
    }

    tableHTML += `
    </tbody>
    </table>
    `;

    container.innerHTML = tableHTML;
}

const instructorForm = document.getElementById("instructorForm");
const showButton = document.getElementById("showButton");

function saveInstructor(event) {
    event.preventDefault();

    const input = document.getElementById("instructorName");
    const name = input.value.trim();
    if (!name) return;

    let instructors = JSON.parse(localStorage.getItem("instructors")) || [];
    instructors.push(name);
    localStorage.setItem("instructors", JSON.stringify(instructors))
    input.value = "";
}

function showInstructors() {
    let instructors = JSON.parse(localStorage.getItem("instructors")) || [];
    const list = document.getElementById("instructorList");
    list.innerHTML = "";
    instructors.forEach(name => {
        const li = document.createElement("li")
        li.textContent = name;
        list.appendChild(li);
    });
}

if (instructorForm && showButton) {
    instructorForm.addEventListener("submit", saveInstructor);
    showButton.addEventListener("click", showInstructors);
}
