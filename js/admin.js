const form = document.getElementById("loginForm");
const button = document.getElementById("loginBtn");
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

// Show / Hide Password
togglePassword.addEventListener("click", () => {

    if(passwordInput.type === "password"){

        passwordInput.type = "text";
        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    }else{

        passwordInput.type = "password";
        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});

// Login
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    button.disabled = true;
    button.innerHTML = "Logging in...";

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value.trim();

    try{

        const response = await fetch("http://localhost:5000/api/admin/login",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                email,
                password

            })

        });

        const data = await response.json();

        if(response.ok){

            localStorage.setItem("token",data.token);

            alert("Login Successful");

            window.location.href="dashboard.html";

        }else{

            alert(data.message);

        }

    }catch(error){

        alert("Unable to connect to server.");

        console.error(error);

    }

    button.disabled=false;

    button.innerHTML="Login";

});