coverPicture = document.getElementById("coverPicture");
coverInput = document.getElementById("coverInput");
cancel = document.getElementById("cancel");

coverPicture.addEventListener("change", () => {
    const reader = new FileReader();

    reader.onload = function(e){
        coverInput.classList.remove("d-none");
        coverInput.src = e.target.result;
        coverInput.style.display = 'block';
        cancel.classList.remove('d-none');
    }

    reader.readAsDataURL(coverPicture.files[0]);
});

cancel.addEventListener("click", () => {
    console.log("clicked cancel");
    coverPicture.value = "";
    coverInput.classList.add("d-none");
    cancel.classList.add("d-none");
});