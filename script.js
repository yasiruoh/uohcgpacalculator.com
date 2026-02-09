// UOH Grading Scale Function
function getGPAandGrade(marks) {
    if (marks < 50) return { gpa: 0.00, grade: "F" };
    if (marks <= 53) return { gpa: 1.00 + (marks - 50) * 0.08, grade: marks >= 54 ? "D+" : "D" };
    if (marks <= 57) return { gpa: 1.33 + (marks - 54) * 0.08, grade: "D+" };
    if (marks <= 60) return { gpa: 1.67 + (marks - 58) * 0.08, grade: "C-" };
    if (marks <= 63) return { gpa: 1.92 + (marks - 61) * 0.08, grade: "C" };
    if (marks <= 67) return { gpa: 2.17 + (marks - 64) * 0.08, grade: "C+" };
    if (marks <= 70) return { gpa: 2.50 + (marks - 68) * 0.08, grade: "B-" };
    if (marks <= 74) return { gpa: 2.75 + (marks - 71) * 0.08, grade: "B" };
    if (marks <= 79) return { gpa: 3.08 + (marks - 75) * 0.08, grade: "B+" };
    if (marks <= 84) return { gpa: 3.50 + (marks - 80) * 0.10, grade: "A-" };
    return { gpa: 4.00, grade: "A" }; 
}

function generateSemesterInputs() {
    let num = parseInt(document.getElementById("numSemesters").value);
    if (isNaN(num) || num <= 0) {
        alert("Please enter a valid number of semesters.");
        return;
    }

    let container = document.getElementById("semesterInputs");
    container.innerHTML = "";

    for (let i = 1; i <= num; i++) {
        container.innerHTML += `
            <div class="semester-block">
                <h3>Semester ${i}</h3>
                <table id="semesterTable${i}">
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Credit Hours</th>
                            <th>Marks (%)</th>
                            <th>GPA</th>
                            <th>Grade</th>
                            <th>Remove</th>
                        </tr>
                    </thead>
                    <tbody></tbody>
                </table>
                <button onclick="addSubject(${i})">➕ Add Subject</button>
            </div>
        `;
    }

    document.getElementById("calculateBtn").style.display = "block";
}

function addSubject(semester) {
    let tbody = document.getElementById(`semesterTable${semester}`).getElementsByTagName("tbody")[0];
    let row = tbody.insertRow();

    row.insertCell(0).innerHTML = `<input type="text" placeholder="Subject Name">`;
    row.insertCell(1).innerHTML = `<input type="number" min="1" placeholder="Credit Hours">`;
    row.insertCell(2).innerHTML = `<input type="number" min="0" max="100" placeholder="Marks">`;
    row.insertCell(3).innerText = "-";
    row.insertCell(4).innerText = "-";
    row.insertCell(5).innerHTML = `<button onclick="removeRow(this)">❌</button>`;
}

function removeRow(button) {
    button.parentNode.parentNode.remove();
}

function calculateCGPA() {
    let num = parseInt(document.getElementById("numSemesters").value);
    let totalQualityPoints = 0;
    let totalCredits = 0;
    let resultsHTML = "<h2>Results:</h2>";

    for (let i = 1; i <= num; i++) {
        let table = document.getElementById(`semesterTable${i}`).getElementsByTagName("tbody")[0];
        let rows = table.getElementsByTagName("tr");

        let semQualityPoints = 0;
        let semCredits = 0;

        for (let row of rows) {
            let credits = parseFloat(row.cells[1].getElementsByTagName("input")[0].value);
            let marks = parseFloat(row.cells[2].getElementsByTagName("input")[0].value);

            if (!isNaN(credits) && !isNaN(marks)) {
                let { gpa, grade } = getGPAandGrade(marks);
                row.cells[3].innerText = gpa.toFixed(2);
                row.cells[4].innerText = grade;

                semQualityPoints += gpa * credits;
                semCredits += credits;
            }
        }

        let semGPA = semQualityPoints / semCredits;
        resultsHTML += `<p>Semester ${i} GPA: <b>${semGPA.toFixed(2)}</b></p>`;

        totalQualityPoints += semQualityPoints;
        totalCredits += semCredits;
    }

    let cgpa = totalQualityPoints / totalCredits;
    resultsHTML += `<hr><p><b>Cumulative CGPA:</b> ${cgpa.toFixed(2)}</p>`;

    document.getElementById("results").innerHTML = resultsHTML;
}
