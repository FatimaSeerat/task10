let students = [];

function addStudent() {
    const nameInput = document.getElementById('name');
    const marksInput = document.getElementById('marks');

    const name = nameInput.value.trim();
    const marks = parseInt(marksInput.value);

    if(name === "" || isNaN(marks)) {
        alert("Please enter valid name and marks!");
        return;
    }

    const student = { name, marks };
    students.push(student);

    nameInput.value = "";
    marksInput.value = "";

    renderTable();
    calculateAverage();
}

function renderTable() {
    const tbody = document.getElementById('studentTable').getElementsByTagName('tbody')[0];
    tbody.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement('tr');

        if(student.marks < 40) {
            row.classList.add('fail');
        }

        const nameCell = document.createElement('td');
        nameCell.textContent = student.name;

        const marksCell = document.createElement('td');
        marksCell.textContent = student.marks;

        const actionCell = document.createElement('td');
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteStudent(index);

        actionCell.appendChild(deleteBtn);

        row.appendChild(nameCell);
        row.appendChild(marksCell);
        row.appendChild(actionCell);

        tbody.appendChild(row);
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    renderTable();
    calculateAverage();
}

function calculateAverage() {
    if(students.length === 0) {
        document.getElementById('average').textContent = 0;
        return;
    }

    const total = students.reduce((sum, student) => sum + student.marks, 0);
    const avg = (total / students.length).toFixed(2);

    document.getElementById('average').textContent = avg;
}
