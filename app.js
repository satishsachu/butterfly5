// const btn = document.getElementById("btn");
const usersContainer = document.getElementById("users");
const loading = document.getElementById("loading");

//
// document.addEventListener("DOMContentLoaded", getUsers);

window.addEventListener("load", getUsers);

// window.onload = getUsers;
async function getUsers() {
  loading.hidden = false;
  usersContainer.innerHTML = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    // const users = response.data;
    const users = await response.json();

    renderUsers(users);
  } catch (error) {
    console.log(error);
  } finally {
    loading.hidden = true;
  }
}

function renderUsers(users) {
  users.forEach((user) => {
    const card = createUserCard(user);

    usersContainer.appendChild(card);
  });
}

function createUserCard(user) {
  const card = document.createElement("div");

  card.style.border = "1px solid black";
  card.style.padding = "10px";
  card.style.margin = "10px";

  const name = document.createElement("h2");
  name.textContent = user.name;

  const email = document.createElement("p");
  email.textContent = user.email;

  const city = document.createElement("p");
  city.textContent = user.address.city;

  card.appendChild(name);
  card.appendChild(email);
  card.appendChild(city);

  return card;
}
