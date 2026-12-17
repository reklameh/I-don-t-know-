const name_ = document.getElementById('username');
const tombol = document.getElementById('btn');
const result = document.getElementById('result');

name_.addEventListener('input', () => {
    result.textContent = name_.value;
}); tombol.addEventListener('click', () => {
    alert(`Hello, ${name_.value}`)
})


