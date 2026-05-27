otherUserBtns = document.getElementsByClassName("otherUserBtn");
otherUserBtn = otherUserBtns[0];

otherUserBtn.addEventListener("click", async(e) => {
    e.stopPropagation();

    const followeeId = otherUserBtn.id;
    if(otherUserBtn.value === "follow"){
        const response = await fetch("/api/follow/followUser", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                followeeId: otherUserBtn.id,
            })
        });

        if(response.ok){
            const data = await response.json();
            console.log(data);
            otherUserBtn.value = "unfollow";
            location.reload();
        }
        else if(response.status == 403){
            otherUserBtn.disabled = true;
        }
    }
    else if(otherUserBtn.value == "unfollow"){
        const response = await fetch("/api/follow/unfollowUser", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                followeeId: followeeId,
            })
        });

        if(response.ok){
            const data = await response.json();
            console.log(data);
            otherUserBtn.value = "follow";
            location.reload();
        }
        else if(response.status == 403){
            otherUserBtn.disabled = true;
        }
    }
})