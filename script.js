const userList = document.getElementById('userList');
const errorMsg = document.getElementById('errorMsg');
const reloadBtn = document.getElementById('reloadBtn');
const themeBtn = document.getElementById('themeBtn');

async function fetchUserData() {
    userList.innerHTML = "";
    errorMsg.textContent = "";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const users = await response.json();

        users.forEach(user => {
            const userCard = document.createElement('div');
            userCard.classList.add('user-card');

            userCard.innerHTML = `
                <h2>${user.name}</h2>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
            `;

            userList.appendChild(userCard);
        });

    } catch (error) {
        errorMsg.textContent = `Error fetching data: ${error.message}`;
    }
}

reloadBtn.addEventListener('click', fetchUserData);

// Day/Night Theme Toggle
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('night');

    if (document.body.classList.contains('night')) {
        themeBtn.textContent = "Switch to Day Mode ☀️";
    } else {
        themeBtn.textContent = "Switch to Night Mode 🌙";
    }
});

// Load Data on Page Start
fetchUserData();
