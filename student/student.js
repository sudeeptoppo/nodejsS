const student = {
    name: "John Doe",
    course: "Computer Science",
    rollNumber: 42,
    Year: 2023
}

function getStudentName() {
    return student.name;
}

function getStudentCourse() {
    return student.course;
}

function getStudentDetails() {
    return student;
}

function updateStudentCourse(newCourse) {
    student.course = newCourse;
}

function deleteStudent() {
    student.name = null;
    student.course = null;
    student.rollNumber = null;
    student.Year = null;
}

module.exports = {
    getStudentName,
    getStudentCourse,
    getStudentDetails,
    updateStudentCourse,
    deleteStudent
}