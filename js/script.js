const unlockHour = 17; // 5:00 PM
const emailTestBypass = true; // Set to false when ready for live emails
const DAY_ACTIVITY_STORAGE_KEY = 'jioSpaceDayActivity';

const phaseConfig = {
    "phase1": { title: "A Little Something For Youuuuu🌼", theme: "theme-day1" },
    "phase2": { title: "A Little Something For You ✨", theme: "theme-day1" },
    "phase3": { title: "i dont have doubt", theme: "theme-day1" },
    "phase4": { title: "Almost There...", theme: "theme-day1" },
    "phase5": { title: "For Your Playlist 🎵", theme: "theme-day1" },
    "phase6": { title: "See You Soon... ☕", theme: "theme-day1" }
};

function logDayActivity(entryText) {
    try {
        const existing = JSON.parse(localStorage.getItem(DAY_ACTIVITY_STORAGE_KEY) || '[]');
        existing.push(`Monday: ${entryText} (${new Date().toLocaleTimeString()})`);
        localStorage.setItem(DAY_ACTIVITY_STORAGE_KEY, JSON.stringify(existing));
    } catch (e) {
        // Ignore storage errors
    }
}

window.onload = () => {
    const firstCard = document.getElementById("phase1") || document.getElementById("day2-step1");
    if (firstCard) firstCard.classList.add("active");
};

function checkPhoneAnswer() {
    const inputField = document.getElementById("phoneInput");
    const errorMsg = document.getElementById("phoneError");
    const answer = inputField.value.trim();
    
    if (answer === "73") {
        logDayActivity("Cracked phone code (73)");

        if (!emailTestBypass) {
            const form = document.getElementById('notificationForm');
            if (form) {
                const formData = new FormData(form);
                fetch(form.action, { method: 'POST', body: formData }).catch(err => console.log(err));
            }
        }
        fadeTransition("phase1", "phase2");
    } else {
        inputField.classList.add("shake");
        errorMsg.classList.remove("hidden");
        setTimeout(() => inputField.classList.remove("shake"), 500);
    }
}

function goBack(currentId, targetId) {
    if (currentId === 'phase3') {
        document.getElementById('ask-music').classList.remove('hidden');
        document.getElementById('ask-language').classList.add('hidden');
        document.getElementById('musicMsg').classList.add('hidden');
    }
    fadeTransition(currentId, targetId);
}

function guessWho() {
    logDayActivity("Opened riddle sequence");
    fadeTransition("phase2", "phase3");
}

function likeMusicYes() {
    const askMusic = document.getElementById("ask-music");
    const askLanguage = document.getElementById("ask-language");
    askMusic.style.opacity = '0';
    setTimeout(() => {
        askMusic.classList.add("hidden");
        askLanguage.classList.remove("hidden");
        askMusic.style.opacity = '1'; 
    }, 300);
}

function clickHindi() {
    const msg = document.getElementById("musicMsg");
    msg.innerText = "You can't feel it... go for English! 😉";
    msg.classList.remove("hidden");
}

function clickEnglish() {
    logDayActivity("Picked English music");
    fadeTransition("phase3", "phase4");
}

function checkFinalAnswer() {
    const inputField = document.getElementById("answerInput");
    const errorMsg = document.getElementById("errorMessage");
    const answer = inputField.value.toLowerCase().trim();
    
    if (answer === "me" || answer === "you") {
        logDayActivity(`Answered final riddle: "${answer}"`);
        fadeTransition("phase4", "phase5", true); 
    } else {
        inputField.classList.add("shake");
        errorMsg.classList.remove("hidden");
        setTimeout(() => inputField.classList.remove("shake"), 500);
    }
}

function fadeTransition(hideId, showId, checkVaultTime = false) {
    const hideElement = document.getElementById(hideId);
    const showElement = document.getElementById(showId);
    const mainTitleElement = document.getElementById("mainTitle");
    
    if (mainTitleElement) mainTitleElement.style.opacity = '0';
    hideElement.classList.remove("active");
    
    setTimeout(() => {
        if (mainTitleElement && phaseConfig[showId]) {
            mainTitleElement.innerText = phaseConfig[showId].title;
            document.body.className = phaseConfig[showId].theme;
        }
        hideElement.classList.add("hidden");
        showElement.classList.remove("hidden");
        
        setTimeout(() => {
            if (mainTitleElement) mainTitleElement.style.opacity = '1';
            showElement.classList.add("active");
        }, 50);
        
        if (checkVaultTime) {
            checkTime();
        }
    }, 500);
}

function checkTime() {
    const currentHour = new Date().getHours();
    if (currentHour >= unlockHour) {
        setTimeout(() => {
            fadeTransition("phase5", "phase6");
        }, 3000); 
    }
}

function checkCountry() {
    const inputField = document.getElementById("countryInput");
    const errorMsg = document.getElementById("countryError");
    const answer = inputField.value.toLowerCase().trim();
    
    if (answer === "georgia") {
        errorMsg.classList.add("hidden");
        navigateTo("tue-promise-step");
    } else {
        inputField.classList.add("shake");
        errorMsg.innerText = "Not quite, Madam! Think of the Caucasus mountains... 😉";
        errorMsg.classList.remove("hidden");
        setTimeout(() => inputField.classList.remove("shake"), 500);
    }
}