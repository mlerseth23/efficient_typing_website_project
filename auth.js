// Efficient Typing Authentication
// Version 0.1 - Sign In form interactions

const signinButton = document.querySelector(".signin-btn");
const authForm = document.getElementById("authForm");
const closeAuthButton = document.getElementById("closeAuthBtn");

// Show or hide the Sign In form
signinButton.addEventListener("click", () => {
    authForm.hidden = !authForm.hidden;
});

// Close the Sign In form
closeAuthButton.addEventListener("click", () => {
    authForm.hidden = true;
});