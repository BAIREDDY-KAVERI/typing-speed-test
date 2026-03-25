document.getElementById("login-form").addEventListener("submit", function(event) {
  event.preventDefault();

  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username && password) {
    localStorage.setItem("loggedInUser", username);
    document.getElementById("login-message").innerText = "Login successful! Redirecting...";
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  } else {
    document.getElementById("login-message").innerText = "Please enter valid credentials.";
  }
});
