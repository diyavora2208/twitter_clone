let likeBtns = document.getElementsByName("likeBtns");
console.log("like length", likeBtns.length);

likeBtns.forEach(likeBtn => {
    likeBtn.addEventListener("click", async(e) => {
        e.stopPropagation();

        const tweet_id = likeBtn.getAttribute("data-id");
        console.log(tweet_id);
        const isLiked = likeBtn.getAttribute("data-isLiked");
        console.log(isLiked);
        
        if(isLiked == 0){
            console.log(isLiked);
            const response2 = await fetch("/api/like/likeTweet", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    tweetId: parseInt(tweet_id),
                })
            });

            if(response2.ok){
                likeBtn.innerHTML = `<i class="fa-solid fa-heart" style="color: rgb(176, 20, 20);"></i>`
                const data = await response2.json();
                console.log(data);
                window.location.reload();
            }
        }
        else if(isLiked == 1){
            console.log(!isLiked);
            const response3 = await fetch("/api/like/dislikeTweet", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    tweetId: parseInt(tweet_id),
                })
            });

            if(response3.ok){
                const data = await response3.json();
                console.log(data);
                window.location.reload();
            }
        }
    })
})

let parentDivs = document.getElementsByName("parentTweet");
console.log("parent length", parentDivs.length);
parentDivs.forEach(parent => {
    parent.addEventListener("click", async() => {

        const tweetId = parent.id;
        const userId = parent.getAttribute("data-id");
        console.log("tweet", tweetId, "user", userId);
        window.location.href = `/api/tweet/otherUserChildTweetPage/${tweetId}/${userId}`;
    })
})

let commentBtns = document.getElementsByName("commentBtns");
commentBtns.forEach(commentBtn => {
    commentBtn.addEventListener("click", async(e) => {
        e.stopPropagation();
        const tweetId = commentBtn.getAttribute("data-id");
        const userId = commentBtn.id;
        window.location.href = `/api/tweet/otherCommentPage/${tweetId}/${userId}`;    
    })
});

let retweetBtns = document.getElementsByName("retweetBtns");
console.log("retweet length", retweetBtns.length);
retweetBtns.forEach(retweetBtn => {
    retweetBtn.addEventListener("click", async(e) => {
        const tweet_id = retweetBtn.getAttribute("data-id");
        const isRetweeted = retweetBtn.getAttribute("data-isRetweeted");
        console.log(tweet_id, isRetweeted);

        if(isRetweeted == 0){
            const response = await fetch("/api/retweet/createRetweet", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    tweetId: tweet_id,
                })
            })

            if(response.ok){
                retweetBtn.innerHTML = `<i class="fa-solid fa-retweet" style="color: rgb(56, 153, 43);"></i>`;
                const data = await response.json();
                console.log(data);
                location.reload();
            }
        }
        else if(isRetweeted == 1){
            const response = await fetch("/api/retweet/removeRetweet", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    tweetId: parseInt(tweet_id),
                })
            });

            if(response.ok){
                const data = await response.json();
                console.log(data);
                window.location.reload();
            }
        }
    })
})

//share tweet (copy url)
const shareBtns = document.getElementsByName("shareBtn");
shareBtns.forEach(shareBtn => {
    shareBtn.addEventListener('click', async () => {
        const tweetId = shareBtn.id;
        const userId = shareBtn.getAttribute("data-id");
        const link = `http://192.168.22.93:8080/api/tweet/otherUserChildTweetPage/${tweetId}/${userId}`;
        await navigator.clipboard.writeText(link);
        alert("link copied");
    });
});