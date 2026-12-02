let message = document.getElementById("message")

const validateForm = (event) => {

    event.preventDefault()

    let username = event.target.username
    let password = event.target.password
    
    if (username.value === "" && password.value === "") {
        message.innerHTML = "Enter username and Password"
    } else if (username.value === "") {
        message.innerHTML = "Enter username"
    } else if (password.value === "") {
        message.innerHTML = "Enter password"
    } 
}