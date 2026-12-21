
# JavaScript Experiment Lab

## Practical Record / Project Documentation

**Concepts:** Functions, Arrays, Strings, Objects and File Handling

## 1. Aim

To design and implement a browser-based application demonstrating JavaScript functions, arrays, strings, objects and file handling through student-record management.

## 2. Objectives

1. Create reusable functions for calculations and display.
2. Store and manipulate records using arrays.
3. Process and search text using string methods.
4. Represent student records as JavaScript objects.
5. Import and export data using JSON and browser file APIs.
6. Publish the application using GitHub Pages.

## 3. Requirements

- A modern web browser
- A text editor
- A GitHub account for online deployment

No server, database, Node.js installation or external library is required.

## 4. Project Description

The Student Record Explorer allows users to add, search and delete student records, calculate summary statistics, export JSON and import a previously exported JSON file.

## 5. Project Structure

```text
javascript-experiment-lab/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

## 6. Concepts and Implementation

### 6.1 Functions

A function is a reusable block of code that performs a particular task.

```javascript
function getGrade(mark) {
  if (mark >= 90) return "A+";
  if (mark >= 80) return "A";
  if (mark >= 70) return "B";
  if (mark >= 60) return "C";
  if (mark >= 50) return "D";
  return "Needs practice";
}
```

Other functions calculate the average, find the highest mark, render records and refresh the view.

### 6.2 Arrays

An array stores an ordered collection of values. The application stores student objects in an array and uses `push()`, `forEach()`, `filter()`, `reduce()` and `map()`.

```javascript
const students = [
  { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
  { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 }
];

students.push(newStudent);
```

### 6.3 Strings

Strings represent text. `trim()` removes surrounding whitespace, `toLowerCase()` standardises case and `includes()` checks for matching text.

```javascript
const searchText = query.trim().toLowerCase();
const found = name.toLowerCase().includes(searchText);
```

### 6.4 Objects

An object stores related information as key-value properties.

```javascript
const student = {
  id: 1,
  name: "Asha",
  subject: "Computer Science",
  mark: 92
};

console.log(student.name);
```

### 6.5 File Handling

The browser File API reads a file selected by the user. JSON methods convert between text and JavaScript data. A Blob provides downloadable file content.

```javascript
const jsonText = JSON.stringify(students, null, 2);
const text = await file.text();
const records = JSON.parse(text);
const blob = new Blob([jsonText], {
  type: "application/json"
});
```

The application validates imported data before using it. It reads only files explicitly selected by the user.

## 7. Procedure

1. Open `index.html` in a modern browser.
2. Observe the sample student records.
3. Add a student name, subject and mark.
4. Search by student name or subject.
5. Observe record count, average and highest mark.
6. Delete a record and observe the updated results.
7. Download the records as JSON.
8. Import the saved JSON file.
9. Test an invalid file and observe the validation message.
10. Reset the sample data.

## 8. Run Locally

Download and extract the project, then open `index.html` in a browser. No installation is required.

## 9. Publish Using GitHub Pages

1. Create a GitHub repository named `javascript-experiment-lab`.
2. Upload all four project files to the repository root.
3. Open **Settings**, then **Pages**.
4. Choose **Deploy from a branch**.
5. Select the `main` branch and the `/(root)` folder.
6. Save and wait for GitHub Pages deployment.

The URL generally follows this pattern:

```text
https://YOUR-USERNAME.github.io/javascript-experiment-lab
```

## 10. Expected Result

A working web application displays student records and supports adding, searching, deleting, summary calculations, JSON export and JSON import.

## 11. Suggested Assessment

| Component | Marks |
|---|---:|
| Functions | 10 |
| Arrays | 10 |
| String manipulation | 10 |
| Objects | 10 |
| File import/export | 10 |
| **Total** | **50** |

## 12. Extension Activities

- Add record editing.
- Add sorting.
- Add subject-wise averages.
- Add CSV export.
- Use browser `localStorage`.

## 13. Conclusion

The experiment demonstrates the practical use of JavaScript functions, arrays, strings and objects in a browser-based application, together with JSON file import and export. GitHub Pages makes the project accessible online without a backend server.
