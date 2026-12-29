function changeColor() {
    document.querySelector(".info").style.color = "red";
}


function updateHeading() {
    document.getElementById("heading").innerText =
        "Hello! Heading Updated Successfully";
}


function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerText = task;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}


function selectFirst() {

    let firstElement = document.querySelector(".message");

    firstElement.innerText = "First Matching Element Selected!";

    firstElement.style.color = "blue";
    firstElement.style.fontWeight = "bold";
}


function displayStudent() {

    let student = {
        name: "Riya",
        rollNo: 101,
        course: "Computer Science",
        college: "Sanjay Ghodawat University",
        marks: 85
    };

    document.getElementById("studentDetails").innerHTML =
        "<h3>Student Information</h3>" +
        "<p>Name: " + student.name + "</p>" +
        "<p>Roll Number: " + student.rollNo + "</p>" +
        "<p>Course: " + student.course + "</p>" +
        "<p>College: " + student.college + "</p>" +
        "<p>Marks: " + student.marks + "</p>";
}
