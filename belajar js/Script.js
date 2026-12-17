function myButton(event) {
    const usrName = "Reklameh";
    const passWord = "reklameh235813";

    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;

    if (username == usrName && password == passWord) {
        alert("Login berhasil");
        return true;
    } else {
        alert("Gagal")
        event.preventDefault();
        return false;
    }
};

