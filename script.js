// Array sa image reels
const magicFiles = ['images/elixir.jpeg', 'images/spellbook.jpeg', 'images/crystal.jpeg'];

let coins = 100;
let isSpinning = false;
let currentBet = 1;
let reelResults = ['', '', ''];
let pendingPayout = 0; // maghold sa win amount before clicking collect reward
// --- bg default ---
let isMuted = false;
let audioInitialized = false;

// sound toggle
function toggleAudio() {
    isMuted = !isMuted;
    const bgm = document.getElementById('audio-bgm');
    const muteBtn = document.getElementById('mute-btn');

    if (isMuted) {
        bgm.pause();
        muteBtn.textContent = "🔇 SOUND OFF";
        muteBtn.style.color = "#ffaa00";
    } else {
        if (audioInitialized) bgm.play();
        muteBtn.textContent = "🔊 SOUND ON";
        muteBtn.style.color = "#00ffff";
    }
}

function playSound(soundId) {
    if (isMuted) return;

    // bgm sound starts pag frist interaction
    if (!audioInitialized) {
        audioInitialized = true;
        document.getElementById('audio-bgm').volume = 0.4; // Keeps background music quiet
        document.getElementById('audio-bgm').play().catch(e => console.log("BGM blocked"));
    }

    const sfx = document.getElementById(soundId);
    if (sfx) {
        sfx.currentTime = 0; // Rewind the sound kung paspas ang spinning one after another
        sfx.play().catch(e => console.log("SFX blocked"));
    }
}

// log message for beautification
const magicFailures = [
    "✨ Your spell backfired and turned your hair purple.",
    "🐸 Ribbit! You accidentally turned yourself into a frog.",
    "💨 FIZZLE! The potion blew up in your face.",
    "🧙‍♂️ An angry wizard teleported your left shoe away.",
    "🧹 Your enchanted broom went rogue and swept you out."
];

// Fantasy runes used for winning confetti
const magicalRunes = ['⚡', '✨', '🔮', '⭐', '🌌', '☀️', '🌀'];

function changeBet(amount) {
    if (isSpinning) return;
    if (amount <= coins) {
        currentBet = amount;
        document.getElementById('bet-display').textContent = currentBet;
    }
}

//  max bet is 10
function maxBet() {
    if (isSpinning) return;
    currentBet = Math.min(10, coins);
    document.getElementById('bet-display').textContent = currentBet;
    triggerShake(); // NEW: The machine violently rattles when you Overcharge!
    spin();
}

// disable anything before collecting reward
function lockControls(disable) {
    const buttons = document.querySelectorAll('.deck-btn, #spin-button');
    buttons.forEach(btn => btn.disabled = disable);
}

function spin() {
    if (isSpinning) return;
    // Removed closeWinModal() from here so it can't be closed by spinning

    // check if enough mana
    if (coins < currentBet) {
        document.getElementById('banner').textContent = "MANA EXHAUSTED. RESET PAGE.";
        return;
    }

    coins -= currentBet;
    document.getElementById('coin-display').textContent = coins;

    // bet amount deduction floats 
    spawnFloatingText(-currentBet, 'lose');

    isSpinning = true;
    lockControls(true);
    document.getElementById('banner').textContent = "CHANNELING SPELL...";
    playSound('audio-spin');

    const reels = [document.getElementById('reel1'), document.getElementById('reel2'), document.getElementById('reel3')];

    reels.forEach(reel => {
        reel.classList.remove('winner');
        reel.classList.add('spinning');
    });

    reels.forEach((reel, index) => {
        setTimeout(() => {
            reel.classList.remove('spinning');
            const randomArtifact = magicFiles[Math.floor(Math.random() * magicFiles.length)];
            reelResults[index] = randomArtifact;
            reel.innerHTML = `<img src="${randomArtifact}" alt="magic item">`;

            if (index === reels.length - 1) {
                checkResult(reels);
            }
        }, (index + 1) * 600);
    });
}

// conditions for winning ug bet wins
function checkResult(reelElements) {
    const r1 = reelResults[0];
    const r2 = reelResults[1];
    const r3 = reelResults[2];

    // win condition
    if (r1 === r2 && r2 === r3) {
        reelElements.forEach(reel => reel.classList.add('winner'));

        let multiplier = 10;
        if (r1 === 'images/elixir.jpeg') multiplier = 30;
        if (r1 === 'images/spellbook.jpeg') multiplier = 20;

        pendingPayout = multiplier * currentBet; // Saves reward temporarily
        document.getElementById('banner').textContent = `🏆 ALCHEMY SUCCESS! +${pendingPayout}`;

        showWinModal(`MANA CHARGED +${pendingPayout}`);
        triggerRuneExplosion(40);
        playSound('audio-youwin');
        playSound('audio-win');
        playSound('audio-jackpot');
    }
    // lose condition
    else {
        // Lose condition: instantly unlocks the game
        isSpinning = false;
        lockControls(false);
        pendingPayout = 0;
        playSound('audio-lose');

        const randomBlunder = magicFailures[Math.floor(Math.random() * magicFailures.length)];
        document.getElementById('banner').textContent = randomBlunder;
        // prompt if hurot na ang imong game money
        if (coins < 1) {
            document.getElementById('banner').textContent = "🔮 COMA! YOU RAN COMPLETELY OUT OF MANA.";
            lockControls(true);
        }
    }
}


// popup win greeting
function showWinModal(textMessage) {
    document.getElementById('modal-payout-text').textContent = textMessage;
    document.getElementById('win-modal').classList.remove('hidden');
}

// for collect reward button
function collectReward() {
    document.getElementById('win-modal').classList.add('hidden');

    // Animates and adding win points
    animateCoins(pendingPayout);

    // with shaking animation pag makadaog
    spawnFloatingText(pendingPayout, 'win');
    triggerShake();

    isSpinning = false;
    lockControls(false);

    // check if enough pa ba imong points for next bet
    setTimeout(() => {
        if (coins < 1) {
            document.getElementById('banner').textContent = "🔮 COMA! YOU RAN COMPLETELY OUT OF MANA.";
            lockControls(true);
        }
    }, (pendingPayout * 25) + 100);

    pendingPayout = 0; // Clears the temporary container
}


function closeWinModal() {
    document.getElementById('win-modal').classList.add('hidden');
}

// -confetti effect
function triggerRuneExplosion(particleCount) {
    const container = document.getElementById('particle-container');

    // Get absolute center coordinate vectors of the webpage window
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight / 2;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'rune-particle';

        // Pick a random magical rune glyph / ang emojies
        particle.textContent = magicalRunes[Math.floor(Math.random() * magicalRunes.length)];

        // Center the starting coordinates perfectly on screen
        particle.style.left = `${originX}px`;
        particle.style.top = `${originY}px`;

        // Calculate random destination vectors using trigonometry angles
        const angle = Math.random() * Math.PI * 2;
        const radius = 100 + Math.random() * 250; // Distance traveled
        const xDist = Math.cos(angle) * radius;
        const yDist = Math.sin(angle) * radius;
        const randomRotation = (Math.random() * 720) - 360;

        // Feed math vectors to the custom CSS animation inline styles
        particle.style.setProperty('--x', `${xDist}px`);
        particle.style.setProperty('--y', `${yDist}px`);
        particle.style.setProperty('--r', `${randomRotation}deg`);

        // Randomize neon hue lighting effects per node
        particle.style.filter = `hue-rotate(${Math.random() * 360}deg)`;

        container.appendChild(particle);

        // Delete from hardware DOM memory entirely after animation expires
        setTimeout(() => {
            particle.remove();
        }, 1200);
    }
}

// shake effect
function triggerShake() {
    const cabinet = document.querySelector('.slot-cabinet');
    cabinet.classList.add('shake');
    // Removes the class after 400ms so it can be shaken again later
    setTimeout(() => cabinet.classList.remove('shake'), 400);
}

// feedback win or lose
function spawnFloatingText(amount, type) {
    const screen = document.querySelector('.reel-screen');
    const text = document.createElement('div');

    text.className = `floating-text ${type === 'win' ? 'text-win' : 'text-lose'}`;
    text.textContent = amount > 0 ? `+${amount}` : amount;

    screen.appendChild(text);

    // Delete it from the DOM after the animation finishes
    setTimeout(() => text.remove(), 1200);
}

// coin adding animation
function animateCoins(amount) {
    let target = coins + amount;
    let counter = setInterval(() => {
        if (coins >= target) {
            coins = target;
            document.getElementById('coin-display').textContent = coins;
            clearInterval(counter);
        } else {
            coins++;
            document.getElementById('coin-display').textContent = coins;
        }
    }, 25);
}
