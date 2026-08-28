// Student registration
const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const student = {
            name: document.getElementById("name").value,
            regno: document.getElementById("regno").value,
            department: document.getElementById("department").value,
            year: document.getElementById("year").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value
        };

        localStorage.setItem("student", JSON.stringify(student));

        window.location.href = "events.html";
    });
}


// Event selection
const selectionForm = document.getElementById("selectionForm");

if (selectionForm) {

    selectionForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const selection = {
            event: document.getElementById("event").value,
            category: document.getElementById("category").value,
            type: document.getElementById("type").value
        };

        localStorage.setItem("selection", JSON.stringify(selection));

        window.location.href = "confirmation.html";
    });
}


// Display confirmation
const studentDetails = document.getElementById("studentDetails");

if (studentDetails) {

    const student =
        JSON.parse(localStorage.getItem("student"));

    const selection =
        JSON.parse(localStorage.getItem("selection"));

    if (student && selection) {

        studentDetails.innerHTML = `
            <p><strong>Name:</strong> ${student.name}</p>
            <p><strong>Register Number:</strong> ${student.regno}</p>
            <p><strong>Department:</strong> ${student.department}</p>
            <p><strong>Year:</strong> ${student.year}</p>
            <p><strong>Email:</strong> ${student.email}</p>
            <p><strong>Phone:</strong> ${student.phone}</p>
            <hr>
            <p><strong>Event:</strong> ${selection.event}</p>
            <p><strong>Category:</strong> ${selection.category}</p>
            <p><strong>Participation:</strong> ${selection.type}</p>
        `;

    } else {

        studentDetails.innerHTML =
            "<p>Registration information not found.</p>";
    }
}
