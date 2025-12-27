   const authBtn = document.getElementById("authBtn");
  const text = authBtn.querySelector("p");

  const states = ["Register", "Login", "Logout"];
  let index = 0;

  authBtn.addEventListener("click", () => {
    authBtn.classList.add("animate");

    setTimeout(() => {
      index = (index + 1) % states.length;
      text.textContent = states[index];
      authBtn.classList.remove("animate");
    }, 400);
  });
 