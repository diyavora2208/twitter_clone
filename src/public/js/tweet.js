let container = document.getElementById("tweet_container");

formatTimeAgo = (date, timezone) => {
    const now = new Date();
    const dateFormat = new Date(date);

    const diffInSeconds = Math.floor((now.getTime() - dateFormat.getTime())/1000);
    const minutes = 60;
    const hours = minutes * 60;
    const day = hours * 24;

    if(diffInSeconds < minutes) return "just now";
    if(diffInSeconds < hours) return Math.floor(diffInSeconds / minutes) + "m ago";
    if(diffInSeconds < day) return Math.floor(diffInSeconds / hours) + "h ago";
    if(diffInSeconds < day*2) return "yesterday";

    return dateFormat.toLocaleDateString("en-US", {timeZone: timezone, month: "long", day: "numeric",});
}

async function getTweets(){

  //fetching all the tweets
  const response = await fetch("/api/tweet/getTweets", {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (response.ok) {
    const data = await response.json();
    const tweetData = data.tweets;
    console.log(tweetData);

    if (tweetData) {
      tweetData.forEach((formData) => {
        const div = document.createElement("div");
        div.innerHTML = `<div class="card">
                                <div class="card-header bg-black">
                                    <div class="d-flex justify-content-between gap-2">
                                        <div id="top" class="d-flex justify-content-start gap-2">
                                            <div>
                                                <p>${formData.full_name}</p>
                                            </div>
                                            <div>
                                                <p class="text-secondary">${formData.username}</p>
                                            </div>
                                            <div>
                                                <p class="text-secondary">${formatTimeAgo(formData.created_at, formData.timezone)}</p>
                                            </div>
                                        </div>
                                        <div>
                                            <form method="post" action="/api/tweet/deleteTweet">
                                                <input type="hidden" name="tweetId" value="${formData.tweet_id}">
                                                <button style="background-color: black; border: none;"><i class="fa-solid fa-trash"></i></button>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                                <div class="parentTweet card-body bg-black" name="parentTweet"  id="${formData.tweet_id}" data-id="${formData.user_id}">
                                    <div id="tweetContent" class="mb-2">
                                        <span class="ms-2">${formData.content}</span>
                                    </div>
                                    <div id="tweetImage">
                                        <img src="/${formData.tweet_image_path}" style="height: 40vh;" class="h-50 w-100 rounded-4" alt="">
                                    </div>   
                                </div>
                                <div class="card footer bg-black">
                                    <div class="d-flex justify-content-start gap-3">
                                        <div class="mt-2 ms-2 d-flex">
                                            <p name="commentBtns" data-id="${formData.tweet_id}" data-isLiked="${formData.is_liked == 0 ? 0 : 1}"><i class="fa-regular fa-comment"></i><p>    
                                            <p>${formData.comment_counts}</p>
                                        </div>
                                        <div class="mt-2 ms-2 d-flex">
                                            <p name="retweetBtns" data-id="${formData.tweet_id}" data-isRetweeted="${formData.is_retweeted == 0 ? 0 : 1}">${formData.is_retweeted ? '<i class="fa-solid fa-retweet" style="color: rgb(56, 153, 43);"></i>' : '<i class="fa-solid fa-retweet"></i>'}</p>
                                            <p>${formData.retweet_counts}</p>
                                        </div>  
                                        <div class="mt-2 ms-2 d-flex">
                                            <p name="likeBtns" data-id="${formData.tweet_id}" data-isLiked="${formData.is_liked == 0 ? 0 : 1}">${formData.is_liked ? '<i class="fa-solid fa-heart" style="color: rgb(176, 20, 20);"></i>' : '<i class="fa-regular fa-heart"></i>'}</p>
                                            <p>${formData.likes_count}</p>
                                        </div> 
                                        <div class="mt-2 ms-2 d-flex">
                                            <p id="${formData.tweet_id}" data-id="${formData.user_id}" name="shareBtn"><i class="fa-solid fa-link"></i></p>
                                        </div>
                                    </div>
                                </div>
                                    
                            </div> <hr class="m-0">`;
                
            container.appendChild(div);
        });

        //like-unlike tweets
        let likeBtns =  document.getElementsByName("likeBtns"); 
        console.log(likeBtns.length);

        likeBtns.forEach(likeBtn => {
            likeBtn.addEventListener("click", async() => {
                const tweet_id = likeBtn.getAttribute("data-id");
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

        //comments of tweet
        let parentDivs = document.getElementsByName("parentTweet");
        parentDivs.forEach(parent => {
            parent.addEventListener("click", async() => {

                const tweetId = parent.id;
                const userId = parent.getAttribute("data-id");
                window.location.href = `/api/tweet/otherUserChildTweetPage/${tweetId}/${userId}`;
            })
        })

        //for comment
        let commentBtns = document.getElementsByName("commentBtns");
        commentBtns.forEach(commentBtn => {
            commentBtn.addEventListener("click", async(e) => {
                e.stopPropagation();
                const tweetId = commentBtn.getAttribute("data-id");
                window.location.href = `/api/tweet/commentPage/${tweetId}`;
            })
        });

        //retweet
        let retweetBtns = document.getElementsByName("retweetBtns");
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
    }
  }
}

getTweets();

