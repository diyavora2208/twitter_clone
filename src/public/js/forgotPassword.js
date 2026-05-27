let myForm = document.getElementById("myForm");
myForm.addEventListener("submit", async(e) => {
    e.preventDefault();
    const account = e.target.account.value;

    const response = await fetch("/api/auth/forgotPassword", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            account: account,
        })
    });

    if(response.ok){
        const data = await response.json();
        console.log(data);
        
        const response2 = await fetch(`/api/otp/generate/${data.userId}`);

        if(response2.ok){
            const data2 = await response2.json();
            location.href = `/api/otp/otpPage/${data.userId}`;
            window.open(`http://localhost:8080/api/user/gmailPage?otp=${data2.otp}&username=${data.username}`, "_blank");
        }
    }
})