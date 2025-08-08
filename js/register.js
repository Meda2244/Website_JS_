let username = document.getElementById("username")
let email = document.getElementById("email")
let password = document.getElementById("password")
let registerBtn = document.getElementById("Sign-up")

registerBtn.addEventListener('click', (e) => {
  e.preventDefault();

  if (username.value === "" || email.value === "" || password.value === "") {
    // alert("Please fill all data!")
   Swal.fire({
  title: "Please fill all data!",
  icon: "warning"
});
  } else {
    localStorage.setItem("username", username.value)
    localStorage.setItem("email", email.value)
    localStorage.setItem("password", password.value)
    // alert("Registration successful! Redirecting to login page...")
    Swal.fire({
  title: "Registration successful!",
  text :"Redirecting to login page...",
  icon: "success",
  draggable: true
});
    setTimeout(() => {
      window.location.href = "login.html"
    }, 1500)
  }
})

let show = document.getElementById('show')
show.addEventListener('click', () => {
  password.type = show.checked ? "text" : "password"
})