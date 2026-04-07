import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyA04iOZEmF1eL5R3nrJzEbmwuXwWrRTwOQ",
  authDomain: "public-page-70169.firebaseapp.com",
  databaseURL: "https://public-page-70169-default-rtdb.firebaseio.com",
  projectId: "public-page-70169",
  storageBucket: "public-page-70169.firebasestorage.app",
  messagingSenderId: "220213379029",
  appId: "1:220213379029:web:a3756acddbee7dd50fc75c"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

window.loadPreview = function () {
    let url = document.getElementById("music").value;
    let player = document.getElementById("audioPlayer");
    let box = document.getElementById("playerBox");

    if (url.includes(".mp3")) {
        player.src = url;
        box.style.display = "block";
    }
};

window.changeSpeed = function (speed) {
    document.getElementById("audioPlayer").playbackRate = speed;
};

window.upload = function () {
    let artist = document.getElementById("artist").value;
    let music = document.getElementById("music").value;
    let cover = document.getElementById("cover").value;
    let status = document.getElementById("status");

    if (!artist || !music || !cover) {
        status.innerText = "⚠️ Fill all fields";
        return;
    }

    push(ref(db, "songs"), {
        artist: artist,
        music: music,
        cover: cover
    });

    status.innerText = "✅ Uploaded successfully!";
};