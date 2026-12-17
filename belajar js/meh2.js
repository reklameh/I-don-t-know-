const nama = document.getElementById('username');
const form = document.getElementById('form');
const teks = document.getElementById('result')

nama.addEventListener('input', () => {
        teks.textContent = nama.value;
    });

form.addEventListener('submit', (event) => {
    event.preventDefault();

    teks.textContent = `Hello, ${teks}`;
})

