followerContainer = document.getElementById("followerContainer");
searchInput = document.getElementById("searchInput");

async function getAllUsers(){

    const response = await fetch("/api/user/getAllUsers");

    if(response.ok){
        const data = await response.json();
        const users = data.users;
        const userId = data.userId;
        
        users.forEach(user => {
            if(user.user_id != userId){
                let div = document.createElement("div");
                div.innerHTML = `<div class="userInfo card mb-2" id="${user.user_id}">
                                    <div class="card-body bg-black rounded-2">
                                        <div class="d-flex justify-content-between">
                                            <div class="d-flex gap-2">
                                                <div>
                                                    <img src="/${user?.profile_picture_path || 'twitter_profile_picture.jpeg'}" alt="" style="height: 6vh; width: 3vw; border-radius: 50%;">
                                                </div>
                                                <div class="d-flex flex-column">
                                                    <span>${user.full_name}</span>
                                                    <span class="text-secondary">${user.username}</span>
                                                </div>
                                            </div>
                                            <div class="d-flex justify-content-center">
                                                <div>
                                                    <input type="button" name="followBtn" class="followBtn btn btn-primary w-30" id="${user.user_id}" value="${user.is_followed ? "unfollow" : "follow"}">
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>`;
                div.id = user.user_id;

                div.addEventListener("click", async()=> {
                    const userId = div.id;
            
                    window.location.href = `/api/user/otherUser/${userId}`;
                });
                
                followerContainer.appendChild(div);
            }
        })
            
        const followBtns = document.getElementsByName("followBtn");
        console.log(followBtns.length);
        followBtns.forEach(followBtn => {
            followBtn.addEventListener("click", async(e) => {
                e.stopPropagation();

                const followeeId = followBtn.id;
                
                if(followBtn.value === "follow"){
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
    }
}

getAllUsers();

searchInput.addEventListener("input", async(e) => {
const data = searchInput.value;
console.log(data);

const response = await fetch(`/api/user/getAllUsers?searchFor=${data}`);

if(response.ok){
    const data = await response.json();
    const users = data.users;
    const userId = data.userId;

    followerContainer.innerHTML = "";
    
    users.forEach(user => {
        if(user.user_id != userId){
            let div = document.createElement("div");
            div.innerHTML = `<div class="userInfo card mb-2" id="${user.user_id}">
                                <div class="card-body bg-black rounded-2">
                                    <div class="d-flex justify-content-between">
                                        <div class="d-flex gap-2">
                                            <div>
                                                <img src="/${user?.profile_picture_path || 'twitter_profile_picture.jpeg'}" alt="" style="height: 6vh; width: 3vw; border-radius: 50%;">
                                            </div>
                                            <div class="d-flex flex-column">
                                                <span>${user.full_name}</span>
                                                <span class="text-secondary">${user.username}</span>
                                            </div>
                                        </div>
                                        <div class="d-flex justify-content-center">
                                            <div>
                                                <input type="button" name="followBtn" class="followBtn btn btn-primary w-30" id="${user.user_id}" value="${user.is_followed ? "unfollow" : "follow"}">
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>`;
            div.id = user.user_id;

            div.addEventListener("click", async()=> {
                const userId = div.id;
        
                window.location.href = `/api/user/otherUser/${userId}`;
            });
            
            followerContainer.appendChild(div);
        }
    })
        
    const followBtns = document.getElementsByName("followBtn");
    console.log(followBtns.length);
    followBtns.forEach(followBtn => {
        followBtn.addEventListener("click", async(e) => {
            e.stopPropagation();

            const followeeId = followBtn.id;
            
            if(followBtn.value === "follow"){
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
}
});