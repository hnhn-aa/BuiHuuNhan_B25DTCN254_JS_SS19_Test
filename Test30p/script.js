let inputElement = document.getElementById("name-input");
let usernameElement = document.getElementById("username");
let passwordElement = document.getElementById("password");
let confirmPassword = document.getElementById("confirm-password");
let buttonElement = document.getElementById("btn");
let newArray = [];

buttonElement.addEventListener("click",() => {
    
    inputElement.innerHTML = "";
    usernameElement.innerHTML = "";
    passwordElement.innerHTML = "";
    confirmPassword.innerHTML = "";

    if(inputElement.value.trim() == ""){
        alert("Họ và tên không được để trống");
        return false;
    }

    if(usernameElement.value.trim() == "" ){
        alert("Tên đăng nhập không được để trống");
        return false;
    }
    
    if(usernameElement.value.trim().length < 4){
        alert("Tên đăng nhập phải có ít nhất 4 ký tự");
        return false;
    }

    if(passwordElement.value.trim() == ""){
        alert("Mật khẩu không được để trống");
        return false;
    }

    if (passwordElement.value.trim().length < 6) {
        alert("Mật khẩu phải có ít nhất 6 ký tự");
        return false;
    }

    if(confirmPassword.value.trim() == ""){
        alert("Xác nhận mật khẩu không được để trống");
        return false;
    }

    if(passwordElement.value !== confirmPassword.value){
        alert("Mật khẩu và xác nhận mật khẩu phải giống nhau");
        return false;
    }
    
    let newAccount = {}
    newAccount = {
        fullname: inputElement.value,
        username: usernameElement.value,
        password: passwordElement.value,
    }

    newArray.push(newAccount);
    localStorage.setItem("users",JSON.stringify(newArray));

    alert("Đăng ký thành công");

});