const fs = require("fs");

const student = [
  {
    rollNumber: 1,
    name: "John Doe",
    course: "Computer Science",
    year: 2023,
  },
  {
    rollNumber: 2,
    name: "Jane Smith",
    course: "Biology",
    year: 2023,
  },
];

fs.writeFileSync("student.json", JSON.stringify(student));

function addStudent(rollNumber, name, course, year) {
  const students = getAllStudents();
  students.push({ rollNumber, name, course, year });

  fs.writeFileSync("student.json", JSON.stringify(students));
  console.log("student added successfully");
}

function getAllStudents() {
  let data = fs.readFileSync("student.json", "utf8");
  return JSON.parse(data);
}

function updateStudentCourse(newCourse, rollNumber) {
  let data = fs.readFileSync("student.json", "utf8");
  let students = JSON.parse(data);
  let student = students.find((s) => s.rollNumber === rollNumber);
  if (!student) {
    console.log("student not found");
    return;
  }
  student.course = newCourse;
  let studentsData = JSON.stringify(students);
  fs.writeFileSync("student.json", studentsData);
  console.log("student course updated successfully");
  return studentsData;
}

function deleteStudent(rollNumber) {
  let students = getAllStudents();
  const index = students.findIndex(
    (student) => student.rollNumber === rollNumber,
  );
  if (index !== -1) {
    students.splice(index, 1);
    fs.writeFileSync("student.json", JSON.stringify(students));
    console.log("student deleted successfully");
    return true;
  } else {
    console.log("student not found");
    return false;
  }
}

module.exports = {
  addStudent,
  getAllStudents,
  updateStudentCourse,
  deleteStudent,
};
