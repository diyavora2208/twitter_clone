inputImage = document.getElementById("tweetImage");
preview = document.getElementById("preview");
cancel = document.getElementById("cancel");

inputImage.addEventListener("change", () => {
    const reader = new FileReader();

    reader.onload = function(e){
        preview.classList.remove("d-none");
        preview.src = e.target.result;
        preview.style.display = 'block';
        cancel.classList.remove('d-none');
    }

    reader.readAsDataURL(inputImage.files[0]);
});

cancel.addEventListener("click", () => {
    inputImage.value = "";
    preview.classList.add("d-none");
    cancel.classList.add("d-none");
});