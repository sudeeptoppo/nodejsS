const students = [{
    name: "John Doe",
    course: "Computer Science",
    rollNumber: 42,
    Year: 2023

}, {
    name: "Jane Smith",
    course: "Biology",
    rollNumber: 43,
    Year: 2023
}];


function addStudent(rollNumber, name, course, Year) {
    students.push({ rollNumber, name, course, Year });
    console.log("student added successfully");
    return students;
}

function getStudent(rollNumber) {
    return students.find((student) => {
        return student.rollNumber === rollNumber;
    })
}

function getAllStudents() {
    return students;
}

function updateStudentCourse(rollNumber, newCourse) {
    const student = getStudent(rollNumber);
    if(student) {
        student.course = newCourse;
        console.log("student course updated successfully");
        return student;
    }else {
        console.log("student not found");
        return null;
    
    }
}
function deleteStudent(rollNumber){
    const index = students.findIndex((student) => student.rollNumber === rollNumber);
    if(index !== -1){
        students.splice(index, 1);
        console.log("student deleted successfully");
        return true;
    }else{
        console.log("student not found");
        return false;
    }
}



module.exports = {
    addStudent,
    getStudent,
    getAllStudents,
    updateStudentCourse,
    deleteStudent   
};