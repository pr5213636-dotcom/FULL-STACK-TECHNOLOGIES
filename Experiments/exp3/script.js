
// ======================================
// JAVASCRIPT EXPERIMENT LAB
// STUDENT RECORD EXPLORER
// ======================================

// 1. ARRAYS AND OBJECTS

const sampleStudents = [
    {
        id: 1,
        name: "Asha",
        subject: "Computer Science",
        mark: 92
    },
    {
        id: 2,
        name: "Ravi",
        subject: "Mathematics",
        mark: 84
    },
    {
        id: 3,
        name: "Priya",
        subject: "Physics",
        mark: 76
    }
];

let students = sampleStudents.map(student => ({...student}));

let nextId = 4;


// 2. FUNCTIONS - GRADE CALCULATION

function getGrade(mark) {

    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs practice";
}


// 3. FUNCTION - CALCULATE AVERAGE

function calculateAverage() {

    if (students.length === 0) return 0;

    const total = students.reduce(
        (sum, student) => sum + student.mark, 0
    );

    return (total / students.length).toFixed(2);
}


// 4. FUNCTION - FIND HIGHEST MARK

function findHighestMark() {

    if (students.length === 0) return 0;

    return Math.max(
        ...students.map(student => student.mark)
    );
}


// 5. FUNCTION - DISPLAY STATISTICS

function updateStatistics() {

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("averageMark").textContent =
        calculateAverage();

    document.getElementById("highestMark").textContent =
        findHighestMark();
}


// 6. FUNCTION - DISPLAY STUDENT RECORDS

function displayStudents(records = students) {

    const table = document.getElementById("studentTable");

    const emptyMessage =
        document.getElementById("emptyMessage");

    table.innerHTML = "";

    if (records.length === 0) {
        emptyMessage.textContent = "No student records found.";
    } else {
        emptyMessage.textContent = "";
    }

    records.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.subject,
            student.mark,
            getGrade(student.mark)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    updateStatistics();
}


// 7. ADD STUDENT

document.getElementById("studentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName")
        .value.trim();

    const subject = document.getElementById("studentSubject")
        .value.trim();

    const mark = Number(
        document.getElementById("studentMark").value
    );

    if (!name || !subject || !Number.isFinite(mark) ||
        mark < 0 || mark > 100) {

        showMessage("Enter valid student details and marks.");
        return;
    }

    const newStudent = {
        id: nextId++,
        name: name,
        subject: subject,
        mark: mark
    };

    students.push(newStudent);

    this.reset();

    displayStudents();
    showMessage("Student added successfully!");
});


// 8. DELETE STUDENT

function deleteStudent(id) {

    students = students.filter(
        student => student.id !== id
    );

    displayStudents();

    showMessage("Student deleted successfully!");
}


// 9. STRING MANIPULATION AND SEARCH

document.getElementById("searchInput")
.addEventListener("input", function() {

    const searchText = this.value.trim().toLowerCase();

    const foundStudents = students.filter(student => {

        return (
            student.name.toLowerCase().includes(searchText) ||
            student.subject.toLowerCase().includes(searchText)
        );

    });

    displayStudents(foundStudents);
});


// 10. EXPORT JSON FILE

document.getElementById("exportBtn")
.addEventListener("click", function() {

    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob(
        [jsonText],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "student-records.json";

    link.click();

    URL.revokeObjectURL(url);

    showMessage("JSON file exported successfully!");
});


// 11. IMPORT JSON FILE

document.getElementById("importFile")
.addEventListener("change", async function(event) {

    const file = event.target.files[0];

    if (!file) return;

    try {

        if (!file.name.toLowerCase().endsWith(".json")) {
            throw new Error("Please select a JSON file.");
        }

        const text = await file.text();

        const records = JSON.parse(text);

        if (!Array.isArray(records)) {
            throw new Error("JSON must contain an array.");
        }

        const validRecords = records.every(student => {

            return (
                student &&
                typeof student === "object" &&
                !Array.isArray(student) &&
                Number.isSafeInteger(student.id) &&
                student.id > 0 &&
                typeof student.name === "string" &&
                student.name.trim().length > 0 &&
                typeof student.subject === "string" &&
                student.subject.trim().length > 0 &&
                typeof student.mark === "number" &&
                Number.isFinite(student.mark) &&
                student.mark >= 0 &&
                student.mark <= 100
            );

        });

        if (!validRecords) {
            throw new Error("Invalid student data in JSON file.");
        }

        const ids = records.map(student => student.id);

        if (new Set(ids).size !== ids.length) {
            throw new Error("Duplicate student IDs found.");
        }

        students = records.map(student => ({
            id: student.id,
            name: student.name.trim(),
            subject: student.subject.trim(),
            mark: student.mark
        }));

        nextId = students.length > 0
            ? Math.max(...students.map(student => student.id)) + 1
            : 1;

        document.getElementById("searchInput").value = "";

        displayStudents();

        showMessage("JSON imported successfully!");

    } catch (error) {

        showMessage("Import failed: " + error.message);

    } finally {

        event.target.value = "";

    }

});


// 12. RESET SAMPLE DATA

document.getElementById("resetBtn")
.addEventListener("click", function() {

    students = sampleStudents.map(student => ({...student}));

    nextId = 4;

    document.getElementById("searchInput").value = "";

    displayStudents();

    showMessage("Sample data restored!");

});


// 13. MESSAGE FUNCTION

function showMessage(message) {

    document.getElementById("message").textContent = message;

}


// 14. INITIAL DISPLAY

displayStudents();
