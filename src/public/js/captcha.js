const regenerateCaptcha = document.getElementById("regenerateCaptcha");
const captchaImage = document.getElementById("captchaImage");

regenerateCaptcha.addEventListener("click", async()=> {
    captchaImage.src = "/api/auth/fetchCaptcha" + Date.now();
});