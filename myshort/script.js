/* =====================================================
   WEBTUBE AI - MAIN JAVASCRIPT
===================================================== */


/* ================= TOAST ================= */

function toast(message){

    const box =
        document.getElementById("toast");

    if(!box) return;

    box.innerText = message;

    box.style.display = "block";

    clearTimeout(window.toastTimer);

    window.toastTimer =
        setTimeout(function(){

            box.style.display = "none";

        },2000);
}


/* ================= SEARCH ================= */

function searchWeb(){

    const input =
        document.getElementById("searchInput");

    if(!input) return;

    const query =
        input.value.trim();

    if(query === ""){
        toast("Type something to search");
        return;
    }

    localStorage.setItem(
        "webtubeLastSearch",
        query
    );

    toast("Searching: " + query);
}


function shortSearch(){

    const input =
        document.getElementById("shortSearch");

    if(!input) return;

    const query =
        input.value.trim();

    if(query === ""){
        toast("Type something to search");
        return;
    }

    localStorage.setItem(
        "webtubeLastSearch",
        query
    );

    toast("Searching: " + query);
}


/* ================= NOTIFICATIONS ================= */

function notify(){

    toast("No new notifications");
}


/* ================= UPLOAD ================= */

function openUpload(){

    const input =
        document.getElementById("uploadInput");

    if(input){
        input.click();
    }

}


function uploadVideo(input){

    if(!input || !input.files.length){
        return;
    }

    const file =
        input.files[0];

    if(!file.type.startsWith("video/")){

        toast("Please select a video");

        return;
    }

    toast(
        "Video selected: " +
        file.name
    );

}


/* ================= SHORT LIKE ================= */

function shortLike(button){

    if(!button) return;

    const short =
        button.closest(".short");

    if(!short) return;

    const actions =
        short.querySelectorAll(
            ".short-action"
        );

    const like = actions[0];

    const dislike = actions[1];

    like.classList.toggle("active");

    dislike.classList.remove("active");

    if(like.classList.contains("active")){

        saveReaction(
            short,
            "like"
        );

        toast("Liked");

    }else{

        saveReaction(
            short,
            "none"
        );

    }

}


/* ================= SHORT DISLIKE ================= */

function shortDislike(button){

    if(!button) return;

    const short =
        button.closest(".short");

    if(!short) return;

    const actions =
        short.querySelectorAll(
            ".short-action"
        );

    const like = actions[0];

    const dislike = actions[1];

    dislike.classList.toggle("active");

    like.classList.remove("active");

    if(dislike.classList.contains("active")){

        saveReaction(
            short,
            "dislike"
        );

        toast("Disliked");

    }else{

        saveReaction(
            short,
            "none"
        );

    }

}


/* ================= REACTION STORAGE ================= */

function saveReaction(short,type){

    const title =
        short.querySelector(
            ".short-info h2"
        );

    const name =
        title ?
        title.innerText :
        "short";

    localStorage.setItem(
        "reaction_" + name,
        type
    );
}


/* ================= SAVE ================= */

function shortSave(button){

    if(!button) return;

    const short =
        button.closest(".short");

    const title =
        short.querySelector(
            ".short-info h2"
        );

    const name =
        title ?
        title.innerText :
        "WebTube Short";

    button.classList.toggle("active");

    let saved =
        JSON.parse(
            localStorage.getItem(
                "webtubeSaved"
            )
        ) || [];

    if(button.classList.contains("active")){

        if(!saved.includes(name)){
            saved.push(name);
        }

        toast("Saved");

    }else{

        saved =
            saved.filter(
                item => item !== name
            );

        toast("Removed from saved");
    }

    localStorage.setItem(
        "webtubeSaved",
        JSON.stringify(saved)
    );
}


/* ================= SUBSCRIBE ================= */

function subscribeShort(button){

    if(!button) return;

    if(button.innerText === "Subscribe"){

        button.innerText =
            "Subscribed";

        button.classList.add(
            "subscribed"
        );

        toast("Subscribed");

    }else{

        button.innerText =
            "Subscribe";

        button.classList.remove(
            "subscribed"
        );

        toast("Unsubscribed");

    }
}


/* ================= SOUND ================= */

function toggleSound(button){

    if(!button) return;

    const short =
        button.closest(".short");

    const video =
        short.querySelector("video");

    if(video.muted){

        video.muted = false;

        button.innerText = "◉";

        toast("Sound on");

    }else{

        video.muted = true;

        button.innerText = "○";

        toast("Sound off");

    }
}


/* ================= SHARE ================= */

async function shortShare(){

    try{

        if(
            navigator.share
        ){

            await navigator.share({

                title:
                    "WebTube Short",

                text:
                    "Watch this Short on WebTube",

                url:
                    window.location.href

            });

        }else{

            await navigator.clipboard.writeText(
                window.location.href
            );

            toast("Link copied");

        }

    }catch(error){

        console.log(error);

    }

}


/* ================= DOWNLOAD ================= */

function shortDownload(button){

    if(!button) return;

    const short =
        button.closest(".short");

    const video =
        short.querySelector("video");

    if(!video) return;

    const source =
        video.currentSrc ||
        video.src;

    if(!source){

        toast("Video unavailable");

        return;
    }

    let downloads =
        JSON.parse(
            localStorage.getItem(
                "webtubeDownloads"
            )
        ) || [];

    if(!downloads.includes(source)){

        downloads.push(source);

        localStorage.setItem(
            "webtubeDownloads",
            JSON.stringify(downloads)
        );

    }

    const link =
        document.createElement("a");

    link.href = source;

    link.download =
        "WebTube-Short.mp4";

    document.body.appendChild(link);

    link.click();

    link.remove();

    toast("Download started");
}


/* ================= COMMENTS ================= */

function openComments(){

    const comment =
        prompt(
            "Write your comment:"
        );

    if(
        comment &&
        comment.trim()
    ){

        let comments =
            JSON.parse(
                localStorage.getItem(
                    "webtubeComments"
                )
            ) || [];

        comments.push({

            text:
                comment.trim(),

            date:
                new Date()
                .toLocaleString()

        });

        localStorage.setItem(
            "webtubeComments",
            JSON.stringify(comments)
        );

        toast("Comment added");

    }
}


/* ================= AUTOPLAY SHORTS ================= */

function setupShortObserver(){

    const videos =
        document.querySelectorAll(
            ".short-video"
        );

    if(!videos.length) return;

    const observer =
        new IntersectionObserver(

            function(entries){

                entries.forEach(
                    function(entry){

                        const video =
                            entry.target;

                        if(
                            entry.isIntersecting
                        ){

                            video.play()
                                .catch(
                                    function(){}
                                );

                            addToHistory(
                                video
                            );

                        }else{

                            video.pause();

                        }

                    }
                );

            },

            {
                threshold:0.70
            }

        );


    videos.forEach(
        function(video){

            observer.observe(video);

        }
    );

}


/* ================= HISTORY ================= */

function addToHistory(video){

    if(!video) return;

    const short =
        video.closest(".short");

    if(!short) return;

    const title =
        short.querySelector(
            ".short-info h2"
        );

    if(!title) return;

    const name =
        title.innerText;

    let history =
        JSON.parse(
            localStorage.getItem(
                "webtubeHistory"
            )
        ) || [];

    history =
        history.filter(
            item => item !== name
        );

    history.unshift(name);

    history =
        history.slice(0,50);

    localStorage.setItem(
        "webtubeHistory",
        JSON.stringify(history)
    );

}


/* ================= WATCH PAGE ================= */

function openVideo(
    videoFile,
    videoTitle
){

    localStorage.setItem(
        "currentVideo",
        videoFile
    );

    localStorage.setItem(
        "currentTitle",
        videoTitle
    );

    window.location.href =
        "watch.html";
}


/* ================= WATCH LIKE ================= */

function watchLike(){

    const like =
        document.getElementById(
            "watchLike"
        );

    const dislike =
        document.getElementById(
            "watchDislike"
        );

    if(!like || !dislike) return;

    like.classList.toggle(
        "active"
    );

    dislike.classList.remove(
        "active"
    );

    toast("Liked");

}


/* ================= WATCH DISLIKE ================= */

function watchDislike(){

    const like =
        document.getElementById(
            "watchLike"
        );

    const dislike =
        document.getElementById(
            "watchDislike"
        );

    if(!like || !dislike) return;

    dislike.classList.toggle(
        "active"
    );

    like.classList.remove(
        "active"
    );

    toast("Disliked");

}


/* ================= WATCH COMMENT ================= */

function watchComment(){

    const input =
        document.getElementById(
            "commentInput"
        );

    if(input){

        input.focus();

    }
}


/* ================= WATCH SHARE ================= */

async function watchShare(){

    try{

        if(
            navigator.share
        ){

            await navigator.share({

                title:
                    localStorage.getItem(
                        "currentTitle"
                    ) ||
                    "WebTube Video",

                text:
                    "Watch this video on WebTube",

                url:
                    window.location.href

            });

        }else{

            await navigator.clipboard.writeText(
                window.location.href
            );

            toast("Link copied");

        }

    }catch(error){}

}


/* ================= WATCH SAVE ================= */

function watchSave(){

    toast("Video saved");

}


/* ================= WATCH DOWNLOAD ================= */

function watchDownload(){

    const video =
        document.getElementById(
            "mainVideo"
        );

    if(!video) return;

    const link =
        document.createElement("a");

    link.href =
        video.currentSrc ||
        video.src;

    link.download =
        "WebTube-Video.mp4";

    document.body.appendChild(link);

    link.click();

    link.remove();

    toast("Download started");

}


/* ================= WATCH SUBSCRIBE ================= */

function watchSubscribe(button){

    if(
        !button
    ) return;

    if(
        button.innerText ===
        "Subscribe"
    ){

        button.innerText =
            "Subscribed";

        button.style.background =
            "#444";

        button.style.color =
            "#fff";

        toast("Subscribed");

    }else{

        button.innerText =
            "Subscribe";

        button.style.background =
            "#fff";

        button.style.color =
            "#000";

        toast("Unsubscribed");

    }

}


/* ================= ADD WATCH COMMENT ================= */

function addComment(){

    const input =
        document.getElementById(
            "commentInput"
        );

    const list =
        document.getElementById(
            "commentList"
        );

    if(!input || !list) return;

    const text =
        input.value.trim();

    if(!text){

        toast(
            "Write a comment first"
        );

        return;
    }

    const comment =
        document.createElement(
            "div"
        );

    comment.className =
        "comment";

    comment.innerHTML =

        "<b>You</b>" +
        "<br>" +
        escapeHTML(text);

    list.prepend(comment);

    input.value = "";

    toast("Comment added");

}


/* ================= SECURITY ================= */

function escapeHTML(text){

    const div =
        document.createElement(
            "div"
        );

    div.textContent =
        text;

    return div.innerHTML;
}


/* ================= SETTINGS ================= */

function saveSetting(
    name,
    value
){

    localStorage.setItem(
        "webtube_" + name,
        value
    );

    toast("Setting saved");

}


/* ================= CLEAR DATA ================= */

function clearAllData(){

    const confirmDelete =
        confirm(
            "Clear all WebTube data?"
        );

    if(
        !confirmDelete
    ) return;

    localStorage.clear();

    toast(
        "All WebTube data cleared"
    );

}


/* ================= PAGE START ================= */

document.addEventListener(
    "DOMContentLoaded",
    function(){

        setupShortObserver();

    }
);