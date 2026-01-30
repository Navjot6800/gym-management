let members = JSON.parse(localStorage.getItem('gymMembers')) || [];
let attendance = JSON.parse(localStorage.getItem('gymAttendance')) || [];
let payments = JSON.parse(localStorage.getItem('gymPayments')) || [];

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    if (sectionId === 'members') updateMembersTable();
    if (sectionId === 'attendance') updateAttendanceSelect();
    if (sectionId === 'payments') updatePaymentSelect();
    updateDashboard();
}

function addMember() {
    const name = document.getElementById('memberName').value;
    const email = document.getElementById('memberEmail').value;
    const joinDate = document.getElementById('joinDate').value;
    const fee = parseFloat(document.getElementById('membershipFee').value);

    if (!name || !email || !joinDate) {
        alert('Please fill all fields');
        return;
    }

    const member = {
        id: Date.now(),
        name,
        email,
        joinDate,
        fee,
        status: 'due'
    };

    members.push(member);
    localStorage.setItem('gymMembers', JSON.stringify(members));
    updateMembersTable();
    updateDashboard();
    updateAttendanceSelect();
    updatePaymentSelect();

    // Clear form
    document.getElementById('memberName').value = '';
    document.getElementById('memberEmail').value = '';
    document.getElementById('joinDate').value = '';
}

function updateMembersTable() {
    const tbody = document.querySelector('#membersTable tbody');
    tbody.innerHTML = '';
    members.forEach(member => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${member.id}</td>
            <td>${member.name}</td>
            <td>${member.email}</td>
            <td>${member.joinDate}</td>
            <td>₹${member.fee}</td>
            <td class="status-${member.status}">${member.status.toUpperCase()}</td>
            <td><button onclick="deleteMember(${member.id})">Delete</button></td>
        `;
    });
}

function deleteMember(id) {
    if (confirm('Delete this member?')) {
        members = members.filter(m => m.id !== id);
        localStorage.setItem('gymMembers', JSON.stringify(members));
        updateMembersTable();
        updateDashboard();
        updateAttendanceSelect();
        updatePaymentSelect();
    }
}

function updateAttendanceSelect() {
    const select = document.getElementById('memberSelect');
    select.innerHTML = '<option value="">Select Member</option>' + 
        members.map(m => `<option value="${m.id}">${m.name} (${m.email})</option>`).join('');
}

function markAttendance() {
    const memberId = parseInt(document.getElementById('memberSelect').value);
    const date = new Date().toISOString().split('T')[0];

    if (!memberId) {
        alert('Select a member');
        return;
    }

    const record = {
        date,
        memberId,
        status: 'present'
    };

    attendance.push(record);
    localStorage.setItem('gymAttendance', JSON.stringify(attendance));
    updateDashboard();
    alert('Attendance marked!');
}

function updatePaymentSelect() {
    const select = document.getElementById('paymentMemberSelect');
    select.innerHTML = '<option value="">Select Member</option>' + 
        members.map(m => `<option value="${m.id}">${m.name}</option>`).join('');
}

function recordPayment() {
    const memberId = parseInt(document.getElementById('paymentMemberSelect').value);
    if (!memberId) {
        alert('Select a member');
        return;
    }

    const member = members.find(m => m.id === memberId);
    const payment = {
        memberId,
        amount: member.fee,
        date: new Date().toISOString().split('T')[0]
    };

    payments.push(payment);
    member.status = 'paid';
    localStorage.setItem('gymMembers', JSON.stringify(members));
    localStorage.setItem('gymPayments', JSON.stringify(payments));
    updateMembersTable();
    updateDashboard();
    alert('Payment recorded!');
}

function updateDashboard() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('totalMembers').textContent = members.length;
    document.getElementById('todayAttendance').textContent = attendance.filter(a => a.date === today).length;
    document.getElementById('pendingPayments').textContent = members.filter(m => m.status === 'due').length;
}

// Initialize
showSection('dashboard');
