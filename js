<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mood-Based Playlist</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            text-align: center;
            transition: background 1s ease-in-out;
        }

        .container {
            margin-top: 50px;
        }

        .mood-buttons button {
            font-size: 18px;
            margin: 10px;
            padding: 10px 20px;
            border: none;
            cursor: pointer;
            border-radius: 5px;
            transition: transform 0.3s;
        }

        .mood-buttons button:hover {
            transform: scale(1.1);
        }

        .hidden {
            display: none;
        }

        /* Animations */
        @keyframes bounceIn { from { transform: scale(0.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInLeft { from { transform: translateX(-100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes zoomIn { from { transform: scale(0.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }

        .bounce-in { animation: bounceIn 1s ease; }
        .fade-in { animation: fadeIn 1s ease; }
        .slide-in-left { animation: slideInLeft 1s ease; }
        .zoom-in { animation: zoomIn 1s ease; }

        iframe {
            margin-top: 20px;
            width: 80%;
            height: 400px;
            border-radius: 10px;
            border: none;
        }
    </style>
</head>
<body>

    <div class="container">
        <h1>Select Your Mood</h1>
        <div class="mood-buttons">
            <button onclick="setMood('happy')">😊 Happy</button>
            <button onclick="setMood('sad')">😢 Sad</button>
            <button onclick="setMood('chill')">😌 Chill</button>
            <button onclick="setMood('focused')">🧠 Focused</button>
        </div>

        <div id="message-container" class="hidden">
            <p id="message"></p>
            <iframe id="playlist-frame" class="hidden"></iframe>
        </div>

        <audio id="background-music" loop></audio>
    </div>

    <script>
        const moods = {
            happy: {
                message: "Stay Happy and Enjoy the Beats! 🎶",
                color: "#FFD700",
                animation: "bounce-in",
                music: "happy.mp3",
                playlist: "https://open.spotify.com/embed/artist/4YRxDV8wJFPHPTeXepOstw?utm_source=generator"
            },
            sad: {
                message: "It's okay to feel down sometimes. Music heals. 💙",
                color: "#6495ED",
                animation: "fade-in",
                music: "sad.mp3",
                playlist: "https://open.spotify.com/embed/artist/7qjJw7ZM2ekDSahLXPjIlN?utm_source=generator"
            },
            chill: {
                message: "Relax and let the good vibes flow. 🍃",
                color: "#98FB98",
                animation: "slide-in-left",
                music: "chill.mp3",
                playlist: "https://open.spotify.com/embed/playlist/0jDQyilLHvhhykLKQwKmCb?utm_source=generator"
            },
            focused: {
                message: "Stay focused and productive! 💡",
                color: "#FFA500",
                animation: "zoom-in",
                music: "focus.mp3",
                playlist: "https://open.spotify.com/embed/playlist/4wGLqPawYG5Uu7u3CycqeR?utm_source=generator"
            }
        };

        function setMood(mood) {
            let moodData = moods[mood];

            // Change Background Color
            document.body.style.background = moodData.color;

            // Show Message with Animation
            let messageContainer = document.getElementById("message-container");
            let messageText = document.getElementById("message");
            let playlistFrame = document.getElementById("playlist-frame");

            messageText.innerText = moodData.message;
            messageContainer.className = moodData.animation;
            messageContainer.classList.remove("hidden");

            // Show Playlist
            playlistFrame.src = moodData.playlist;
            playlistFrame.classList.remove("hidden");

            // Play Background Music
            let audio = document.getElementById("background-music");
            audio.src = moodData.music;
            audio.play();
        }
    </script>

</body>
</html>
