const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

function openLetter() {
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");

    music.play().then(() => {
        musicButton.textContent = "♫ Pause Music";
    }).catch(() => {
        musicButton.textContent = "♫ Play Music";
    });

    window.scrollTo(0, 0);
}

function goBack() {
    document.getElementById("page2").classList.remove("active");
    document.getElementById("page1").classList.add("active");

    window.scrollTo(0, 0);
}

function toggleMusic() {
    if (music.paused) {
        music.play().then(() => {
            musicButton.textContent = "♫ Pause Music";
        }).catch(() => {
            musicButton.textContent = "♫ Play Music";
        });
    } else {
        music.pause();
        musicButton.textContent = "♫ Play Music";
    }
}
