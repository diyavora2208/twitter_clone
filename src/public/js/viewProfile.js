let userProfiles = document.getElementsByName("userProfile");

userProfiles.forEach(userProfile => {
    userProfile.addEventListener("click", () => {
        const userId = userProfile.id;

        location.href = `/api/user/otherUser/${userId}`;
    })
})