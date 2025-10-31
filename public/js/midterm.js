document.getElementById('booking-form').onsubmit = () => {
const form = document.querySelector('form');
const destination = document.getElementById('Destination');
const numPassengers = document.getElementById('Num');
const erMain = document.getElementById('er-main');
const erDest = document.getElementById('er-dest');
const erPass = document.getElementById('er-pass');
    clearErrors();
    let isvalid = true;
    if (!destination.value || destination.value === 'Choose') {
        erDest.style.display = 'inline';
        isvalid = false;
    }
    if (!numPassengers.value || parseInt(numPassengers.value) === 0) {
        erPass.style.display = 'inline';
        isvalid = false;
    }
    if (!isvalid) {
        erMain.style.display = 'inline';
    }
    return isvalid;
}

function clearErrors() {
    let errors = document.getElementsByClassName("error");
    for (let i=0; i<errors.length; i++) {
        errors[i].style.display="none";
    }
}