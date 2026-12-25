
/* =====================================
   CHRISTMAS MAGIC 2.0
   Desenvolvido por Pablo
===================================== */


/* =====================================
   1. LUZES DA ÁRVORE
===================================== */

const treeLights = document.getElementById("treeLights");

const colors = [
    "#ffd166",
    "#ff4d6d",
    "#ffffff",
    "#65e6a5",
    "#70c7ff"
];

for (let i = 0; i < 65; i++) {

    const light = document.createElement("span");

    light.classList.add("light");

    const y = 12 + Math.random() * 78;

    const maxWidth = 20 + y * 2.8;

    const x = 50 + (Math.random() - 0.5) * maxWidth;

    light.style.left = `${x}%`;
    light.style.top = `${y}%`;

    light.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];

    light.style.animationDelay =
        `${Math.random() * 2}s`;

    light.style.animationDuration =
        `${1 + Math.random() * 2}s`;

    treeLights.appendChild(light);

}


/* =====================================
   2. PRESENTE PRINCIPAL
===================================== */

const gift = document.getElementById("gift");

const message = document.getElementById("message");

const clickText = document.getElementById("clickText");

gift.addEventListener("click", () => {

    if (gift.classList.contains("open")) {
        return;
    }

    gift.classList.add("open");

    message.classList.add("show");

    clickText.textContent =
        "Seu presente especial chegou! ❤️";

    createSparkles();

});


/* =====================================
   3. PRESENTES SURPRESA
===================================== */

const surpriseGifts =
    document.querySelectorAll(".surprise-gift");

const surpriseMessage =
    document.getElementById("surpriseMessage");

surpriseGifts.forEach(item => {

    item.addEventListener("click", () => {

        const text = item.dataset.message;

        surpriseMessage.textContent = text;

        surpriseGifts.forEach(gift => {

            gift.classList.remove("opened");

        });

        item.classList.add("opened");

        surpriseMessage.classList.remove("show");

        requestAnimationFrame(() => {

            surpriseMessage.classList.add("show");

        });

        createSparkles();

    });

});


/* =====================================
   4. CONTAGEM REGRESSIVA
===================================== */

function updateCountdown() {

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
        return false;
    }

    const now = new Date();

    let year = now.getFullYear();

    let christmas = new Date(
        year,
        11,
        25,
        0,
        0,
        0
    );

    // Se o Natal deste ano já chegou,
    // contar até o próximo Natal.

    if (now >= christmas) {

        year++;

    }

    const target = new Date(
        year,
        11,
        25,
        0,
        0,
        0
    );

    const difference = target - now;

    const days = Math.floor(
        difference / 86400000
    );

    const hours = Math.floor(
        (difference % 86400000) / 3600000
    );

    const minutes = Math.floor(
        (difference % 3600000) / 60000
    );

    const seconds = Math.floor(
        (difference % 60000) / 1000
    );

    daysEl.textContent =
        String(days).padStart(3, "0");

    hoursEl.textContent =
        String(hours).padStart(2, "0");

    minutesEl.textContent =
        String(minutes).padStart(2, "0");

    secondsEl.textContent =
        String(seconds).padStart(2, "0");

    return true;

}

if (updateCountdown()) {
    setInterval(updateCountdown, 1000);
}


/* =====================================
   5. PARTÍCULAS DOURADAS
===================================== */

function createSparkles() {

    for (let i = 0; i < 35; i++) {

        const sparkle = document.createElement("span");

        sparkle.textContent = "✦";

        sparkle.style.position = "fixed";

        sparkle.style.left =
            `${Math.random() * 100}vw`;

        sparkle.style.top =
            `${Math.random() * 100}vh`;

        sparkle.style.color = "#ffd166";

        sparkle.style.fontSize =
            `${10 + Math.random() * 18}px`;

        sparkle.style.pointerEvents = "none";

        sparkle.style.zIndex = "10";

        document.body.appendChild(sparkle);

        sparkle.animate(
            [
                {
                    opacity: 1,
                    transform: "translateY(0) scale(1)"
                },
                {
                    opacity: 0,
                    transform: "translateY(-100px) scale(0)"
                }
            ],
            {
                duration: 1200 + Math.random() * 1000,
                easing: "ease-out"
            }
        );

        setTimeout(() => {

            sparkle.remove();

        }, 2300);

    }

}


/* =====================================
   6. NEVE ANIMADA
===================================== */

const canvas = document.getElementById("snow");

const ctx = canvas.getContext("2d");

let snowflakes = [];

function resizeCanvas() {

    const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = window.innerWidth * ratio;

    canvas.height = window.innerHeight * ratio;

    canvas.style.width =
        `${window.innerWidth}px`;

    canvas.style.height =
        `${window.innerHeight}px`;

    ctx.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
    );

    const quantity = Math.min(
        130,
        Math.floor(window.innerWidth / 5)
    );

    snowflakes = Array.from(
        { length: quantity },
        () => ({

            x: Math.random() * window.innerWidth,

            y: Math.random() * window.innerHeight,

            radius: Math.random() * 2.5 + 0.5,

            speed: Math.random() * 1.3 + 0.3,

            wind: Math.random() * 0.7 - 0.35,

            opacity: Math.random() * 0.7 + 0.3

        })
    );

}

function animateSnow() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    snowflakes.forEach(flake => {

        ctx.beginPath();

        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255,255,255,${flake.opacity})`;

        ctx.fill();

        flake.y += flake.speed;

        flake.x += flake.wind;

        if (flake.y > window.innerHeight) {

            flake.y = -5;

            flake.x =
                Math.random() * window.innerWidth;

        }

        if (flake.x > window.innerWidth) {

            flake.x = 0;

        }

        if (flake.x < 0) {

            flake.x = window.innerWidth;

        }

    });

    requestAnimationFrame(animateSnow);

}

resizeCanvas();

animateSnow();

window.addEventListener("resize", resizeCanvas);


/* =====================================
   7. COMPARTILHAMENTO
===================================== */

const shareButton =
    document.getElementById("shareButton");

shareButton.addEventListener("click", async () => {

    const shareData = {

        title: "Christmas Magic 🎄",

        text:
            "Preparei uma experiência especial de Natal para você! Abra o presente e descubra a mensagem. ❤️",

        url: window.location.href

    };

    try {

        if (navigator.share) {

            await navigator.share(shareData);

        } else if (navigator.clipboard?.writeText) {

            await navigator.clipboard.writeText(
                `${shareData.text}\n${shareData.url}`
            );

            alert(
                "Link copiado! Agora você pode compartilhar. 🎄"
            );

        } else {

            prompt(
                "Copie o link para compartilhar:",
                window.location.href
            );

        }

    } catch (error) {

        if (error.name !== "AbortError") {

            prompt(
                "Copie o link para compartilhar:",
                window.location.href
            );

        }

    }

});



/* =====================================
   8. MÚSICA NATALINA
===================================== */

const musicButton = document.getElementById("musicButton");

let audioContext = null;
let musicActive = false;
let musicTimer = null;
let noteIndex = 0;

// Melodia original em estilo natalino
const melody = [
    [523.25, 659.25, 783.99],
    [587.33, 698.46, 880.00],
    [659.25, 783.99, 987.77],
    [587.33, 698.46, 880.00],

    [523.25, 659.25, 783.99],
    [493.88, 587.33, 739.99],
    [440.00, 523.25, 659.25],
    [493.88, 587.33, 739.99],

    [523.25, 659.25, 783.99],
    [659.25, 783.99, 987.77],
    [783.99, 987.77, 1174.66],
    [659.25, 783.99, 987.77],

    [587.33, 698.46, 880.00],
    [523.25, 659.25, 783.99],
    [493.88, 587.33, 739.99],
    [523.25, 659.25, 783.99]
];

// Tocar uma nota
function playNote(frequency, startTime, duration) {

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(
        frequency,
        startTime
    );

    gain.gain.setValueAtTime(0.001, startTime);

    gain.gain.linearRampToValueAtTime(
        0.055,
        startTime + 0.08
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        startTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.05);
}

// Tocar acorde
function playChord(notes) {

    if (!audioContext || audioContext.state !== "running") {
        return;
    }

    const now = audioContext.currentTime;

    notes.forEach((frequency, index) => {

        playNote(
            frequency,
            now + index * 0.025,
            0.55
        );

    });
}

// Iniciar música
async function startMusic() {

    try {

        if (!audioContext) {

            const AudioContextClass =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioContextClass) {
                alert("Seu navegador não suporta reprodução de áudio.");
                return;
            }

            audioContext = new AudioContextClass();

        }

        await audioContext.resume();

        if (audioContext.state !== "running") {
            throw new Error("O áudio não conseguiu iniciar.");
        }

        musicActive = true;
        noteIndex = 0;

        clearInterval(musicTimer);

        musicButton.textContent = "♫ Desativar música";

        playChord(melody[noteIndex]);

        musicTimer = setInterval(() => {

            noteIndex = (noteIndex + 1) % melody.length;

            playChord(melody[noteIndex]);

        }, 600);

    } catch (error) {

        console.error("Erro ao iniciar música:", error);

        musicActive = false;

        musicButton.textContent = "♫ Tentar novamente";

        alert("Não foi possível iniciar o áudio. Verifique o volume do dispositivo.");

    }

}

// Desativar música
function stopMusic() {

    clearInterval(musicTimer);

    musicActive = false;

    musicButton.textContent = "♫ Ativar música";

}

// Botão de controle
musicButton.addEventListener("click", async () => {

    if (musicActive) {

        stopMusic();

    } else {

        await startMusic();

    }

});


/* =====================================
   9. FOGOS DE ARTIFÍCIO
===================================== */

const fireworksCanvas = document.getElementById("fireworks");
const fireworksCtx = fireworksCanvas.getContext("2d");

let particles = [];

function resizeFireworks() {

    const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    fireworksCanvas.width = window.innerWidth * ratio;
    fireworksCanvas.height = window.innerHeight * ratio;

    fireworksCanvas.style.width = `${window.innerWidth}px`;
    fireworksCanvas.style.height = `${window.innerHeight}px`;

    fireworksCtx.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
    );

}


function launchFirework(x, y) {

    const colors = [
        "#ffd166",
        "#ffffff",
        "#ffcf70",
        "#ff9f43"
    ];

    const color =
        colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 55; i++) {

        const angle =
            (Math.PI * 2 * i) / 55;

        const speed =
            Math.random() * 3 + 1;

        particles.push({

            x: x,

            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            life: 1,

            color: color,

            size: Math.random() * 2 + 1

        });

    }

}


function animateFireworks() {

    fireworksCtx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles = particles.filter(
        particle => particle.life > 0
    );

    particles.forEach(p => {

        fireworksCtx.beginPath();

        fireworksCtx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        fireworksCtx.fillStyle = p.color;

        fireworksCtx.globalAlpha = p.life;

        fireworksCtx.fill();

        fireworksCtx.globalAlpha = 1;

        p.x += p.vx;

        p.y += p.vy;

        p.vy += 0.025;

        p.life -= 0.012;

    });

    requestAnimationFrame(animateFireworks);

}


const fireworksButton =
    document.getElementById("fireworksButton");

fireworksButton.addEventListener("click", () => {

    for (let i = 0; i < 4; i++) {

        setTimeout(() => {

            launchFirework(

                window.innerWidth *
                (0.15 + Math.random() * 0.7),

                window.innerHeight *
                (0.15 + Math.random() * 0.4)

            );

        }, i * 350);

    }

});


resizeFireworks();

animateFireworks();

window.addEventListener(
    "resize",
    resizeFireworks
);


/* =====================================
   FIM DO CHRISTMAS MAGIC 2.0
===================================== */

console.log(
    "Christmas Magic 2.0 iniciado com sucesso! Desenvolvido por Pablo."
);
