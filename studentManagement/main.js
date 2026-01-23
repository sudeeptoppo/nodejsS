const student = require('./student');

// Adding a new student
student.addStudent(44, "Alice Johnson", "Mathematics", 2023);
student.addStudent(45, "Johnson Alice", "science", 2023);
student.addStudent(46, "Alice harper", "computer science", 2023);
// Getting a student by roll number
console.log(student.getStudent(42));
// Getting all students
console.log(student.getAllStudents());
// Updating a student's course
console.log(student.updateStudentCourse(43, "Physics"));
// Deleting a student
console.log(student.deleteStudent(42));
