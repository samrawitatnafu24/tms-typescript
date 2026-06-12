import { Temporal } from "@js-temporal/polyfill";
// 1. Import the Student model at the top
import { Student } from "./tms-client/models/student.model";

const student: Student = {
    id: "STU-001",
    name: "Hana Tadesse",
    enrollmentDate: Temporal.Now.instant(),
};

// Try these what does the compiler say?
// student.id = "STU-999";
// console.log(student.gpa.toFixed(2));
console.log(student.gpa?.toFixed(2) ?? "Not yet graded");

function processStudent(raw: unknown) {
    if (raw && typeof raw === "object") {
        const studentRaw = raw as Record<string, any>;
        const gpaDisplay = studentRaw.gpa?.toFixed(2) ?? "Not yet graded";
        
        // Fixed: Moved inside the braces and changed back to studentRaw
        console.log(`Student ${studentRaw.name} GPA: ${gpaDisplay}`);
    } else {
        console.error("Invalid student data received");
    }
}
import { parseStudent } from "./tms-client/models/student.model";
console.log(parseStudent({ id: "STU-001", name: "Hana" }));
// Prints a valid Student object
//parseStudent({ id: 42, name: "Test" });
// Throws: TypeError: Expected id to be a string, received number

import { AssessmentItem, calculateGrade } from './src/models/assessment.model';
const quiz: AssessmentItem = {
id: "QUIZ-001",
kind: "quiz",
title: "SQL Basics",
correctAnswers: 8,
totalQuestions: 10,
};
const lab: AssessmentItem = {
id: "LAB-001",
kind: "lab",
title: "REST API Project",
functionalityScore: 85,
codeQualityScore: 90,
};
console.log(`Quiz grade: ${calculateGrade(quiz)}%`); // 80
console.log(`Lab grade: ${calculateGrade(lab)}%`); // 87
// Verify readonly try this line and check the compiler error:
//quiz.id = "QUIZ-999";
// ERROR: Cannot assign to 'id' because it is a read-only property

import { EnrollmentStatus, describeEnrollment } from "./tms-client/models/enrollment.model";

const pending: EnrollmentStatus = {
status: "PENDING",
requestedAt: Temporal.Now.instant(),
studentId: "STU-001",
courseId: "CRS-101",
};
console.log(describeEnrollment(pending));
// Awaiting approval since 2026-05-08T...

import { CourseStatus, describeCourse } from "./tms-client/models/course.model";
const webDev: CourseStatus = {
status: "ACTIVE",
enrolledCount: 28,
startDate: Temporal.PlainDate.from("2026-09-01"),
};
console.log(describeCourse(webDev));
// Should print something like: Active with 28 students since 2026-09-01

import { ApiResponse, renderResponse } from "./tms-client/api-response.model";
import { Course } from "./tms-client/models/course.model";
const studentRes: ApiResponse<Student> = {
status: "success",
data: {
id: "STU-001",
name: "Dawit Bekele",
enrollmentDate: Temporal.Now.instant(),
gpa: 3.4,
},
fetchedAt: new Date(Temporal.Now.instant().epochMilliseconds),
};
console.log(
    renderResponse(studentRes, (student) => `${student.name} GPA: ${student.gpa ?? "N/A"}`),
);
// Nowtest with a different data type
const courseListRes: ApiResponse<Course[]> = {
status: "success",
data: [
{
id: "CRS-101",
title: "Web Development Fundamentals",
capacity: 30,
startDate: Temporal.PlainDate.from("2026-09-01"),
},
],
fetchedAt: new Date(Temporal.Now.instant().epochMilliseconds),
};
console.log(
renderResponse(courseListRes, (courses) =>
courses.map((course) => course.title).join(", "),
),
);


// ==========================================
// 5. EXERCISE 7 TEST SCENARIOS (TEMPORAL TIMESTAMPS)
// ==========================================

// 1. Record the exact execution moment of an enrollment approval in UTC
const approvedAt = Temporal.Now.instant();
console.log(`Approved at (UTC): ${approvedAt}`);

// 2. Format and translate the exact same point in time into specific local timezones
const addisTime = approvedAt.toZonedDateTimeISO("Africa/Addis_Ababa");
const londonTime = approvedAt.toZonedDateTimeISO("Europe/London");
console.log(`Addis Wall-Clock Time: ${addisTime.toPlainTime()}`);
console.log(`London Wall-Clock Time: ${londonTime.toPlainTime()}`);

// 3. Track full day intervals until a target course start date without time attributes
const courseStart = Temporal.PlainDate.from("2026-09-01");
const today = Temporal.Now.plainDateISO();
const daysUntilStart = today.until(courseStart).total({ unit: "days" });
console.log(`${Math.floor(daysUntilStart)} days until course starts`);

// 4. Calculate total remaining timeline duration until an assignment deadline expires
const deadline = Temporal.PlainDate.from("2026-12-15");
const remaining = today.until(deadline);
console.log(`${remaining.total({ unit: "days" })} days until assignment is due`);
