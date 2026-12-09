
const welcomeBtn = document.getElementById("welcome-btn");
const welcomeMsg = document.getElementById("welcome-message");

welcomeBtn.addEventListener("click", function () {
    welcomeMsg.textContent =
        " أهلاً بك في بحثي عن منصات التعلم الإلكتروني! أتمنى لك قراءة ممتعة ومفيدة.";
    welcomeMsg.classList.add("show");
});


const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? " الوضع الفاتح" : " الوضع الداكن";
});

