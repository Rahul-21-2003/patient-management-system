let patients = JSON.parse(localStorage.getItem("patients")) || [];

const form = document.getElementById("patientForm");
const table = document.getElementById("patientTable");

// INPUT ELEMENTS (FIX)
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const genderInput = document.getElementById("gender");
const symptomsInput = document.getElementById("symptoms");
const mobileInput = document.getElementById("mobile");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const patient = {
        name: nameInput.value,
        age: ageInput.value,
        gender: genderInput.value,
        symptoms: symptomsInput.value,
        mobile: mobileInput.value
    };

    patients.push(patient);
    localStorage.setItem("patients", JSON.stringify(patients));

    form.reset();
    displayPatients();
});

function displayPatients() {
    table.innerHTML = "";

    patients.forEach((p, index) => {
        table.innerHTML += `
        <tr>
            <td>${p.name}</td>
            <td>${p.age}</td>
            <td>${p.gender}</td>
            <td>${p.symptoms}</td>
            <td>${p.mobile}</td>
            <td>
                <button class="delete-btn" onclick="deletePatient(${index})">
                    Delete
                </button>
            </td>
        </tr>`;
    });
}

function deletePatient(index) {
    patients.splice(index, 1);
    localStorage.setItem("patients", JSON.stringify(patients));
    displayPatients();
}

// Load data on page load
displayPatients();