
function speak(text) {
    if (!aiEnabled) return;

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.volume = 1;
    speech.pitch = 1;

    speechSynthesis.speak(speech);
}

let aiEnabled = true;

window.selectLanguage = function(language) {

    // Save the selected language.
    localStorage.setItem("communityLanguage", language);

    // Immediately translate the page without reloading.
    window.dispatchEvent(new Event("languageChanged"));

    // Close the language popup.
    const popup = document.getElementById("languagePopup");

    if (popup) {
        popup.style.display = "none";
    }

    // Stop any previous voice.
    speechSynthesis.cancel();

    // Welcome the user in the selected language.
    setTimeout(() => {

        let speechText = "";
        let speechLang = "";

        if (language === "english") {
            speechText =
                "Welcome to Community Connect. How can I help you today?";
            speechLang = "en-US";

        } else if (language === "telugu") {
            speechText =
                "నమస్కారం. కమ్యూనిటీ కనెక్ట్ కి స్వాగతం. మీ సమస్యను చెప్పండి.";
            speechLang = "te-IN";

        } else if (language === "hindi") {
            speechText =
                "नमस्ते। कम्युनिटी कनेक्ट में आपका स्वागत है।";
            speechLang = "hi-IN";
        }

        if (speechText) {
            const speech = new SpeechSynthesisUtterance(speechText);

            speech.lang = speechLang;
            speech.rate = 1;
            speech.pitch = 1;
            speech.volume = 1;

            speechSynthesis.speak(speech);
        }

    }, 500);
};

// Show language selection when the page opens.
function showLanguagePopup() {
    const popup = document.getElementById("languagePopup");

    if (popup) {
        popup.style.display = "flex";
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showLanguagePopup);
} else {
    showLanguagePopup();
}

// Allow the user to change language again.
window.changeLanguage = function() {
    showLanguagePopup();
};

// AI voice ON/OFF.
window.toggleAI = function() {

    aiEnabled = !aiEnabled;

    const button = document.getElementById("aiToggleBtn");

    if (aiEnabled) {

        if (button) {
            button.innerHTML = "🔊 AI Assistant ON";
        }

    } else {

        speechSynthesis.cancel();

        if (button) {
            button.innerHTML = "🔇 AI Assistant OFF";
        }
    }
};

// Display available browser voices in the console.
window.showVoices = function() {

    const voices = speechSynthesis.getVoices();

    console.log("Available Voices:");

    voices.forEach((voice) => {
        console.log(voice.name, voice.lang);
    });
};
