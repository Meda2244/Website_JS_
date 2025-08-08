let username = document.getElementById("username")
let password = document.getElementById("password")
let loginBtn = document.getElementById("Sign-In")

loginBtn.addEventListener('click', (e) => {
    e.preventDefault()

    let getusername = localStorage.getItem("username")
    let getpassword = localStorage.getItem("password")

    if (username.value === "" || password.value === "") {
        // alert("Please fill all data!")
        Swal.fire({
  title: "Please fill all data!",
  icon: "warning"
});
    } else {
        if (username.value === getusername && password.value === getpassword) {
            // alert("Login successful!")
            Swal.fire({
  title: "Login successful!",
  text :"Redirecting to home page...",
  icon: "success",
  draggable: true
});
            setTimeout(() => {
                window.location.href = "index.html"
            }, 1000)
        } else {
            // alert("Invalid username or password!")
            Swal.fire({
  icon: "error",
  title: "Invalid username or password!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
        }
    }
})

let show = document.getElementById('show')
show.addEventListener('click', () => {
  password.type = show.checked ? "text" : "password"
})