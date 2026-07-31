const mycheckbox = document.getElementById("mycheckbox");

const visa = document.getElementById("myvisa");
const passport = document.getElementById("paypalbtn");
const mastercard = document.getElementById("mastercardbtn");

const subresult = document.getElementById("subresult");
const paymentresult = document.getElementById("paymentresult");

const submit = document.getElementById("mybutton");

submit.onclick = function () {

    if (mycheckbox.checked) {
        subresult.textContent = "You are subscribed";
    } else {
        subresult.textContent = "You are not subscribed";
    }

    if (visa.checked) {
        paymentresult.textContent = "Visa selected";
    }
    else if (passport.checked) {
        paymentresult.textContent = "Paypal selected";
    }
    else if (mastercard.checked) {
        paymentresult.textContent = "Mastercard selected";
    }
    else {
        paymentresult.textContent = "No payment selected";
    }
};