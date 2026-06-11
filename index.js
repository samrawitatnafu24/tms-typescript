"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const polyfill_1 = require("@js-temporal/polyfill");
const student_model_1 = require("./tms-client/models/student.model");
const student = {
    id: "STU-001",
    name: "Hana Tadesse",
    enrollmentDate: polyfill_1.Temporal.Now.instant(),
};
// Try these what does the compiler say?
//student.id = "STU-999";
//console.log(student.gpa.toFixed(2));
console.log(student.gpa?.toFixed(2) ?? "Not yet graded");
function processStudent(raw) {
    if ((0, student_model_1.isStudent)(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
        console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
    }
    else {
        console.error("Invalid student data received");
    }
}
const student_model_2 = require("./tms-client/models/student.model");
console.log((0, student_model_2.parseStudent)({ id: "STU-001", name: "Hana" }));
// Prints a valid Student object
(0, student_model_2.parseStudent)({ id: 42, name: "Test" });
// Throws: TypeError: Expected id to be a string, received number
const assessment_model_js_1 = require("./models/assessment.model.js");
const quiz = {
    id: "QUIZ-001",
    kind: "quiz",
    title: "SQL Basics",
    correctAnswers: 8,
    totalQuestions: 10,
};
const lab = {
    id: "LAB-001",
    kind: "lab",
    title: "REST API Project",
    functionalityScore: 85,
    codeQualityScore: 90,
};
console.log(`Quiz grade: ${(0, assessment_model_js_1.calculateGrade)(quiz)}%`);
console.log(`Lab grade: ${(0, assessment_model_js_1.calculateGrade)(lab)}%`);
