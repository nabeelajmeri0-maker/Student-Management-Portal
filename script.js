let students = [];

function addStudent() {
    let name = document.getElementById("name").value;
    let marks = document.getElementById("marks").value;

    if (name === "" || marks === "") {
        alert("Please fill all fields");
        return;
    }

    if (marks < 0 || marks > 100) {
        alert("Marks must be between 0 and 100");
        return;
    }

    let grade, status;

    if (marks >= 80) {
        grade = "A";
        status = "Pass";
    } else if (marks >= 60) {
        grade = "B";
        status = "Pass";
    } else if (marks >= 40) {
        grade = "C";
        status = "Pass";
    } else {
        grade = "F";
        status = "Fail";
    }

    let student = {
        name: name,
        marks: marks,
        grade: grade,
        status: status
    };

    students.push(student);
    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("marks").value = "";
}

function displayStudents() {
    let tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    let pass = 0;
    let fail = 0;
    let totalMarks = 0;

    for (let i = 0; i < students.length; i++) {
        let s = students[i];
        totalMarks += Number(s.marks);

        if (s.status === "Pass") {pass++;
        }else {fail++;
            
        }

        tableBody.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.marks}</td>
                <td>${s.grade}</td>
                <td>${s.status}</td>
                <td>
                    <button class="delete" onclick="deleteStudent(${i})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }

    let avg = (totalMarks / students.length || 0).toFixed(2);
    document.getElementById("summary").innerText =
        `Total: ${students.length} | Pass: ${pass} | Fail: ${fail} | Avg Marks: ${avg}`;
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}




var a="JavaScript-is-very-powerful";
var b=a.split("-");
var c= b.join(" ");
console.log(c);


var arry="Apple";
var anu=arry.split("").reverse().join("").toLowerCase();
console.log(anu);


var munim="RACECAR HELLO";
var s="RACECAR HELLO"
if(munim===s){
    
console.log("Palindrome hai!").reverse("");

}else{
    console.log("this is not Palindrome hai!");
    
}