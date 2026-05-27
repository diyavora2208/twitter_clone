const followBtns = document.getElementsByName("followBtn");
console.log("followBtns", followBtns.length);

followBtns.forEach(followBtn => {
    followBtn.addEventListener("click", async(e) => {
        e.stopPropagation(); 

        const followeeId = followBtn.id;

        if(followBtn.value == "follow"){
            const response = await fetch("/api/follow/followUser", {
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
                followBtn.value = "unfollow";
                location.reload();
            }
            else if(response.status == 403){
                followBtn.disabled = true;
            }
        }
        else if(followBtn.value == "unfollow"){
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
                followBtn.value = "follow";
                location.reload();
            }
            else if(response.status == 403){
                followBtn.disabled = true;
            }
        }
    })
})