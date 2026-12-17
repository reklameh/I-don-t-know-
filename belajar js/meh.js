const body = document.body;
const btn = document.getElementById('btn');
const box = document.getElementById('box');
const nama = document.getElementById('username');
const submitBtn = document.getElementById('submit')


function ubahBg() {
    body.classList.toggle('active');
};

btn.addEventListener('click', ubahBg);
btn.addEventListener('mouseover', () => {
    btn.classList.add('btnStyle');
}); btn.addEventListener('mouseout', () => {
    btn.classList.remove('btnStyle');
});



submitBtn.addEventListener('click', () => {
    alert("Halo, " + nama.value)
})