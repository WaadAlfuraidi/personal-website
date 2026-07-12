const greetingButton = document.getElementById("greetingButton");
const currentYear = document.getElementById("currentYear");

greetingButton.addEventListener("click", function () {
    alert("أهلاً وسهلاً بك في موقعي الشخصي!");
});

currentYear.textContent = new Date().getFullYear();