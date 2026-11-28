let student = {
    name: "",
    id: "",
    course: ""
}

function showMessage(msg) {
    document.getElementById("message").innerText = msg
}

function create() {
    student.name = document.getElementById("name").value
    student.id = document.getElementById("id").value
    student.course = document.getElementById("course").value
    showMessage("Student details are added")
    view()
}

function view() {
    document.getElementById("output").innerHTML =
        "<b>Name:</b> " + student.name + "<br>" +
        "<b>Id:</b> " + student.id + "<br>" +
        "<b>Course:</b> " + student.course
}

function update_the_details() {
    student.name = document.getElementById("name").value
    student.id = document.getElementById("id").value
    student.course = document.getElementById("course").value
    showMessage("Student details are updated")
    view()
}

function deleteall() {
    student.name = ""
    student.id = ""
    student.course = ""
    document.getElementById("name").value = ""
    document.getElementById("id").value = ""
    document.getElementById("course").value = ""
    document.getElementById("output").innerHTML = ""
    showMessage("Student details are deleted")
}
