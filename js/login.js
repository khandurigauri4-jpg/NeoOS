const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authForm = document.getElementById("authForm");
const switchText = document.querySelector(".switch-text");

let isLogin = true;

// ---------------------------
// LOGIN FORM
// ---------------------------

function loadLoginForm() {

    authTitle.textContent = "Welcome Back";

    authSubtitle.textContent =
        "Sign in to access your personalized workspace.";

    authForm.innerHTML = `

        <div class="input-group">

            <label>Email</label>

            <input
    id="loginEmail"
    type="email"
    placeholder="Enter your email">

        </div>

        <div class="input-group">

            <label>Password</label>

            <div class="password-wrapper">

                <input
                    id="loginPassword"
                    type="password"
                    placeholder="Enter your password">

                <i
                    id="togglePassword"
                    class="fa-solid fa-eye"></i>

            </div>

        </div>

        <div class="form-options">

            <label>

                <input type="checkbox">

                Remember Me

            </label>

            <a href="#">

                Forgot Password?

            </a>

        </div>

        <button class="login-btn">

            Launch NeoOS

        </button>

    `;

    switchText.innerHTML = `
        Don't have an account?
        <a href="#" id="switchForm">
            Sign Up
        </a>
    `;

    attachEvents();
}

// ---------------------------
// SIGN UP FORM
// ---------------------------

function loadSignupForm() {

    authTitle.textContent = "Create Account";

    authSubtitle.textContent =
        "Create your NeoOS workspace.";

    authForm.innerHTML = `

        <div class="input-group">

            <label>Full Name</label>

            <input
    id="signupName"
    type="text"
    placeholder="Enter your full name">

        </div>

        <div class="input-group">

            <label>Email</label>

            <input
    id="signupEmail"
    type="email"
    placeholder="Enter your email">

        </div>

        <div class="input-group">

            <label>Password</label>

            <div class="password-wrapper">

                <input
    id="signupPassword"
    type="password"
    placeholder="Enter your password">

                <i
                    id="togglePassword"
                    class="fa-solid fa-eye"></i>

            </div>

        </div>

        <div class="input-group">

            <label>Confirm Password</label>

            <input
                type="password"
                placeholder="Confirm password">

        </div>

        <button class="login-btn">

            Create Workspace

        </button>

    `;

    switchText.innerHTML = `
        Already have an account?
        <a href="#" id="switchForm">
            Login
        </a>
    `;

    attachEvents();
}

// ---------------------------
// EVENTS
// ---------------------------

function attachEvents() {

    const togglePassword =
        document.getElementById("togglePassword");

    const password =
document.getElementById("loginPassword") ||
document.getElementById("signupPassword");

    togglePassword.addEventListener("click", () => {

        if(password.type === "password"){

            password.type = "text";

            togglePassword.classList.replace(
                "fa-eye",
                "fa-eye-slash"
            );

        }

        else{

            password.type = "password";

            togglePassword.classList.replace(
                "fa-eye-slash",
                "fa-eye"
            );

        }

    });

    document
        .getElementById("switchForm")
        .addEventListener("click",(e)=>{

            e.preventDefault();

            isLogin = !isLogin;

            if(isLogin){

                loadLoginForm();

            }

            else{

                loadSignupForm();

            }

        });

}



// Initial Page

loadLoginForm();

authForm.addEventListener("submit", (e) => {

    e.preventDefault();

    if(isLogin){

        const email =
        document.getElementById("loginEmail").value.trim();

        const password =
        document.getElementById("loginPassword").value.trim();

        const savedEmail =
        localStorage.getItem("userEmail");

        const savedPassword =
        localStorage.getItem("userPassword");

        if(email === savedEmail && password === savedPassword){

            window.location.href = "boot.html";

        }

        else{

            alert("Invalid Email or Password!");

        }

    }

    else{

        const name =
        document.getElementById("signupName").value.trim();

        const email =
        document.getElementById("signupEmail").value.trim();

        const password =
        document.getElementById("signupPassword").value.trim();

        localStorage.setItem("userName", name);

        localStorage.setItem("userEmail", email);

        localStorage.setItem("userPassword", password);

        alert("Account Created Successfully!");

        isLogin = true;

        loadLoginForm();

    }

});