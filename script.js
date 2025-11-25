const database = {
    users: [
        { id: 'admin', pass: '123', role: 'director', name: 'Sr. Diretor' },
        { id: 'aluno1', pass: '123', role: 'student', name: 'Joãozinho' }
    ],
    payments: [],
    materials: [],
    studentRequests: []
};

let currentUser = null;

function toggleSubjectField() {
    const role = document.getElementById('reg-role').value;
    const group = document.getElementById('reg-subject-group');
    if (role === 'teacher') {
        group.classList.remove('hidden');
    } else {
        group.classList.add('hidden');
    }
}

document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const idInput = document.getElementById('login-id').value;
    const passInput = document.getElementById('login-pass').value;

    const user = database.users.find(u => u.id === idInput && u.pass === passInput);

    if (!user) {
        alert("Matrícula ou Senha incorretos!");
        return;
    }

    currentUser = user;
    document.getElementById('login-container').classList.add('hidden');

    if (user.role === 'director') {
        document.getElementById('director-dashboard').classList.remove('hidden');
        document.getElementById('dir-name').innerText = user.name;
        renderPayments();
    }
    else if (user.role === 'teacher') {
        document.getElementById('teacher-dashboard').classList.remove('hidden');
        document.getElementById('teacher-info-display').innerText =
            `Prof. ${user.name} | Disciplina: ${user.subject.toUpperCase()}`;
        renderStudentRequests();
    }
    else if (user.role === 'student') {
        document.getElementById('student-dashboard').classList.remove('hidden');
        document.getElementById('student-name-display').innerText = user.name;
        renderMaterials();
    }
});

function logout() {
    currentUser = null;
    document.querySelectorAll('.dashboard').forEach(d => d.classList.add('hidden'));
    document.getElementById('login-container').classList.remove('hidden');
    document.getElementById('login-form').reset();
}

document.getElementById('register-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const role = document.getElementById('reg-role').value;
    const name = document.getElementById('reg-name').value;
    const id = document.getElementById('reg-id').value;
    const pass = document.getElementById('reg-pass').value;
    let subject = null;

    if (database.users.find(u => u.id === id)) {
        alert("Erro: Já existe um usuário com essa Matrícula!");
        return;
    }

    if (role === 'teacher') {
        subject = document.getElementById('reg-subject').value;
    }

    database.users.push({ id, pass, role, name, subject });

    alert(`Usuário ${name} cadastrado com sucesso!`);
    this.reset();
    toggleSubjectField();
});

const paymentForm = document.getElementById('payment-form');
if (paymentForm) {
    paymentForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('pay-employee').value;
        const amount = document.getElementById('pay-amount').value;
        database.payments.push({ name, amount });
        alert('Pagamento registrado!');
        this.reset();
        renderPayments();
    });
}

function renderPayments() {
    const tbody = document.querySelector('#payment-table tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    database.payments.forEach(p => {
        tbody.innerHTML += `<tr><td>${p.name}</td><td>R$ ${p.amount}</td></tr>`;
    });
}

const materialForm = document.getElementById('material-form');
if (materialForm) {
    materialForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const title = document.getElementById('material-title').value;
        const content = document.getElementById('material-content').value;
        const fileInput = document.getElementById('material-file');

        let fileUrl = null;
        let fileName = null;
        if (fileInput && fileInput.files.length > 0) {
            fileUrl = URL.createObjectURL(fileInput.files[0]);
            fileName = fileInput.files[0].name;
        }

        database.materials.push({
            title, content, fileUrl, fileName,
            author: currentUser.name,
            subject: currentUser.subject
        });

        alert(`Material de ${currentUser.subject} postado!`);
        this.reset();
    });
}

function renderStudentRequests() {
    const list = document.getElementById('student-requests-list');
    list.innerHTML = '';

    const myRequests = database.studentRequests.filter(req => req.subject === currentUser.subject);

    if (myRequests.length === 0) {
        list.innerHTML = '<li>Nenhuma dúvida pendente.</li>';
        return;
    }

    myRequests.forEach(req => {
        list.innerHTML += `<li><strong>${req.studentName}:</strong> ${req.topic}</li>`;
    });
}

function clearRequests() {
    if (confirm(`Apagar dúvidas de ${currentUser.subject}?`)) {
        database.studentRequests = database.studentRequests.filter(req => req.subject !== currentUser.subject);
        renderStudentRequests();
    }
}

const requestForm = document.getElementById('request-form');
if (requestForm) {
    requestForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const subject = document.getElementById('request-subject').value;
        const topic = document.getElementById('request-topic').value;

        database.studentRequests.push({
            subject,
            topic,
            studentName: currentUser.name
        });

        alert('Dúvida enviada!');
        this.reset();
    });
}

function renderMaterials() {
    const feed = document.getElementById('materials-feed');
    feed.innerHTML = '';

    if (database.materials.length === 0) {
        feed.innerHTML = '<p>Nenhum material disponível no momento.</p>';
        return;
    }

    database.materials.forEach(mat => {
        let pdfLink = mat.fileUrl ? `<br><a href="${mat.fileUrl}" target="_blank" class="pdf-link">📄 ${mat.fileName}</a>` : '';

        feed.innerHTML += `
                <div class="material-item">
                    <small>${mat.subject.toUpperCase()}</small>
                    <h4>${mat.title}</h4>
                    <p>${mat.content}</p>
                    ${pdfLink}
                    <br><small style="color: #7f8c8d; display:block; margin-top:10px;">Por: ${mat.author}</small>
                </div>`;
    });
}