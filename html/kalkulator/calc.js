const angka = document.querySelector('#mainCount h1');

let count = '0';
let operator = null;
firstNum = null;

function input(num) {
    if (count === '0') {
        count = String(num)
    } else {
        count += String(num)
    }

    display()
}

function display() {
    if (operator === null) {
        angka.textContent = count;
    } else {
        angka.textContent = `${firstNum} ${operator} ${count}`
    }
}

function setOperator(ops) {
    operator = ops;
    firstNum = Number(count)
    count = '0'

    display()
}

function hasil() {
    let secondNum = Number(count)
    let result;

    if (operator === '+') {
        result = firstNum + secondNum;
    } else if (operator === '-') {
        result = firstNum - secondNum;
    } else if (operator === 'x') {
        result = firstNum * secondNum;
    } else if (operator === '/') {
        result = firstNum / secondNum;
    }

    count = String(result)
    firstNum = null;
    operator = null;

    display()
}

function resetBtn(){
    count = '0';
    operator = null;
    firstNum = null;

    angka.textContent = count
}
