const body = document.body

const angka = document.getElementById('angka')

let count = 0;

function kurang() {
    count--;
    angka.textContent = count;
}

function tambah() {
    count++;
    angka.textContent = count
}


function reset() {
    count = 0;
    angka.textContent = count
}