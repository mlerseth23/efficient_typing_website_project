// Efficient Typing
// Authentication Version 0.2

// STEP 1: Connect to Supabase

const SUPABASE_URL = "https://rksukwagpuuqnlzezvdx.supabase.co";
const SUPABASE_KEY = "sb_publishable_bGgsqjrJm6rKiV2INlwW3A_ELug1pMd";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// STEP 2: Find the HTML elements

const signinButton = document.querySelector(".signin-btn");
const signoutButton = document.getElementById("signoutBtn");

const authForm = document.getElementById("authForm");
const closeAuthButton = document.getElementById("closeAuthBtn");

const loginButton = document.getElementById("loginBtn");
const signupButton = document.getElementById("signupBtn");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const authMessage = document.getElementById("authMessage");

// STEP 3: Open and close the form

signinButton.addEventListener("click", () => {
    authForm.hidden = !authForm.hidden;
});

closeAuthButton.addEventListener("click", () => {
    authForm.hidden = true;
});

// STEP 4: Display messages

function showAuthMessage(message) {
    authMessage.textContent = message;
}

// STEP 5: Create an account

signupButton.addEventListener("click", async () => {

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        showAuthMessage("Please enter your email and password.");
        return;
    }

    signupButton.disabled = true;

    try {
        const { data, error } = await db.auth.signUp({
            email: email,
            password: password
        });

        if (error) {
            showAuthMessage(error.message);
            return;
        }

        if (data.session) {
            showAuthMessage("Account created! You are signed in.");
        } else {
            showAuthMessage(
                "Please check your email for a confirmation link."
            );
        }

    } catch (error) {
        showAuthMessage("Connection error. Please try again.");
        console.error(error);
    } finally {
        signupButton.disabled = false;
    }
});

// STEP 6: Log in

loginButton.addEventListener("click", async () => {

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        showAuthMessage("Please enter your email and password.");
        return;
    }

    loginButton.disabled = true;

    try {
        const { error } = await db.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            showAuthMessage(error.message);
            return;
        }

        showAuthMessage("Successfully signed in!");
        passwordInput.value = "";

    } catch (error) {
        showAuthMessage("Connection error. Please try again.");
        console.error(error);
    } finally {
        loginButton.disabled = false;
    }
});

// STEP 7: Sign out

signoutButton.addEventListener("click", async () => {

    const { error } = await db.auth.signOut();

    if (error) {
        showAuthMessage(error.message);
        return;
    }

    authForm.hidden = true;
    passwordInput.value = "";
});

// STEP 8: Update the buttons

function updateAuthDisplay(session) {

    const signedIn = Boolean(session);

    signinButton.hidden = signedIn;
    signoutButton.hidden = !signedIn;

    if (signedIn) {
        authForm.hidden = true;
        passwordInput.value = "";
    }
}

// STEP 9: Detect authentication changes

db.auth.onAuthStateChange((event, session) => {
    updateAuthDisplay(session);
});

// STEP 10: Check for an existing session

async function checkSession() {

    const { data, error } = await db.auth.getSession();

    if (error) {
        console.error(error);
        return;
    }

    updateAuthDisplay(data.session);
}

checkSession();
