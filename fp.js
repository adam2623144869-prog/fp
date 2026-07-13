let modes = document.getElementById("modes")
let submit = document.getElementById("form-submit")
let todo = document.getElementById("button-addon2")
let counter = 0
let span = document.getElementById("todo")

modes.addEventListener("click" , function(){
    document.body.classList.toggle("dark-scene")
    if(modes.innerText == "Dark Mode"){
        modes.innerHTML = "Light Mode"
    }
    else{
        modes.innerHTML = "Dark Mode"
    }
})

submit.addEventListener("click" , function(){
    let name = document.getElementById("inputname")
    let password = document.getElementById("inputPassword")
    let age = document.getElementById("inputAge")
    let Email = document.getElementById("inputEmail")
    let confirm = document.getElementById("inputPassword2")
    let country = document.getElementById("inputcountry")
    let message1 = document.getElementById("message1")
    let message2 = document.getElementById("message2")
    let message3 = document.getElementById("message3")
    let message4 = document.getElementById("message4")
    let message5 = document.getElementById("message5")
    let message6 = document.getElementById("message6")
    let message7 = document.getElementById("message7")

    if(name.value == "" || name.value.length < 3){
        message1.innerHTML = "name must be at least 3 "
        message1.style.color = "red"
        name.classList.add("invalid")
    }
    else{
        message1.innerHTML = "Your name is valid"
        name.classList.add("valid")
        message1.style.color = "green"
    }

    if(Email.value == "" ){
        message2.innerHTML = "Email must be filled"
        Email.classList.add("invalid")
        message2.style.color = "red"
    }
    else{
        message2.innerHTML = "Your Email is valid"
        Email.classList.add("valid")
        message2.style.color = "green"
    }

    if(age.value == "" || Number(age.value) < 13 || Number(age.value) > 100){
        message3.innerHTML = "Age is invalid"
        message3.style.color = "red"
        age.classList.add("invalid")
    }
    else{
        message3.innerHTML = "Age is valid"
        message3.style.color = "green"
        age.classList.add("valid")
    }
    
    if(password.value.length < 8 || password.value == ""){
        message4.innerHTML = "Password is invalid"
        message4.style.color = "red"
        password.classList.add("invalid")
    }
    else{
        message4.innerHTML = "Password is valid"
        message4.style.color = "green"
        password.classList.add("valid")
    }

    if(confirm.value != password.value || confirm == ""){
        message5.innerHTML = "Passwords dosen't match"
        message5.style.color = "red"
        confirm.classList.add("invalid")
    }
    else{
        message5.innerHTML = "Passwords Match"
        message5.style.color = "green"
        confirm.classList.add("valid")
    }

    if(country.value == ""){
        message6.innerHTML = "Choose your country"
        message6.style.color = "red"
        country.classList.add("invalid")
    }
    else{
        message6.innerHTML = "Valid country"
        message6.style.color = "green"
        country.classList.add("valid")
    }
})

todo.addEventListener("click" , function(){
    let list = document.getElementById("list")
    let ul = document.getElementById("ul")
    if(list.value == ""){
        alert("Enter your task")
    }
    else{
        counter++
        span.innerHTML = counter
        ul.innerHTML += `<li>${list.value}</li>`
        list.value = ""
    }
    
})