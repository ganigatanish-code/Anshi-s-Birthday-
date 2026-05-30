const bunny = document.getElementById("bunny");
const barkAudio = document.getElementById("bark-sound");

function toggleMemories() {
    const memoryLane = document.getElementById("memory-lane");
    memoryLane.classList.toggle("hidden");

    if (!memoryLane.classList.contains("hidden")) {
        memoryLane.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function reveal() {
    const message = document.getElementById("message");
    const isOpening = message.classList.contains("hidden");

    message.classList.toggle("hidden");

    if (isOpening && window.confetti) {
        confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.65 },
        });
    }
}

async function playBark() {
    animateBunny();

    if (await playLocalBark()) {
        return;
    }

    await playOnlineBark();
}

async function playLocalBark() {
    if (!barkAudio) {
        return false;
    }

    try {
        barkAudio.pause();
        barkAudio.currentTime = 0;
        barkAudio.volume = 0.85;
        await barkAudio.play();
        return true;
    } catch (error) {
        return false;
    }
}

async function playOnlineBark() {
    try {
        const bark = new Audio("https://actions.google.com/sounds/v1/animals/dog_bark.ogg");
        bark.volume = 0.6;
        await bark.play();
        return true;
    } catch (error) {
        alert("Sound is blocked or bark.wav is missing. Please upload bark.wav and allow sound for this website.");
        return false;
    }
}

function animateBunny() {
    if (!bunny) {
        return;
    }

    bunny.classList.remove("barking");
    void bunny.offsetWidth;
    bunny.classList.add("barking");
}