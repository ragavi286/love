// Simple login
function validateLogin() {
  const name = document.getElementById("name").value.toLowerCase();
  const password = document.getElementById("password").value;

  // Change these to your boyfriend's details
  if (name === "rk" && password === "loveyou") {
    window.location.href = "home.html";
    return false;
  } else {
    alert("Oops! Try again, my love 💔");
    return false;
  }
}

// Surprise reveal
function showSurprise() {
  const surprise = document.getElementById("surprise");
  surprise.classList.remove("hidden");
  surprise.style.animation = "fadeIn 2s ease";
}

