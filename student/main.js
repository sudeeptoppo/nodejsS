const s = require('./student.js');

console.log("Student Name:", s.getStudentName());
console.log("Student Course:", s.getStudentCourse());

console.log("Student Details:", s.getStudentDetails());

console.log("Updating Student Course to 'Mathematics'...");
s.updateStudentCourse('Mathematics');
console.log("Updated Student Details:", s.getStudentDetails());

console.log("Deleting Student...");
s.deleteStudent();
console.log("Deleted Student Details:", s.getStudentDetails());




