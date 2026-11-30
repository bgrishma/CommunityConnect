
import { translations } from "./translation.js";

const startVoiceBtn = document.getElementById("startVoiceBtn");
const voiceOutput = document.getElementById("voiceOutput");

const nameInput = document.getElementById("name");
const locationInput = document.getElementById("location");
const descriptionInput = document.getElementById("description");
const issueTypeInput = document.getElementById("issueType");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition;
let currentStep = 0;
let isListening = false;

const steps = ["name", "location", "description"];

const settings = {
    english: {
        code: "en-IN",
        prompts: [
            "Please say your name.",
            "Please say the location.",
            "Please describe your problem."
        ]
    },
    telugu: {
        code: "te-IN",
        prompts: [
            "దయచేసి మీ పేరు చెప్పండి.",
            "సమస్య ఉన్న ప్రదేశాన్ని చెప్పండి.",
            "దయచేసి మీ సమస్యను వివరించండి."
        ]
    },
    hindi: {
        code: "hi-IN",
        prompts: [
            "कृपया अपना नाम बताइए।",
            "समस्या का स्थान बताइए।",
            "कृपया अपनी समस्या बताइए।"
        ]
    }
};

function getLanguage() {
    return localStorage.getItem("communityLanguage") || "english";
}

function getText(key) {
    return translations[getLanguage()]?.[key]
        || translations.english[key]
        || "";
}

function showMessage(message) {
    voiceOutput.textContent = message;
}

function speakPrompt(message) {
    if (!("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = settings[getLanguage()].code;
    speech.rate = 0.9;

    speechSynthesis.speak(speech);
}

function detectIssue(text) {
    const value = text.toLowerCase();

    const categories = [
        {
            type: "Water Leakage",
            words: ["water", "leak", "నీరు", "నీటి", "లీక్", "पानी", "जल", "रिसाव"]
        },
        {
            type: "Road Damage",
            words: ["road", "pothole", "రోడ్డు", "గుంత", "రహదారి", "सड़क", "गड्ढा"]
        },
        {
            type: "Street Light Failure",
            words: ["street light", "streetlight", "light", "వీధి దీపం", "లైట్", "स्ट्रीट लाइट", "बत्ती"]
        },
        {
            type: "Garbage Collection",
            words: ["garbage", "waste", "trash", "చెత్త", "कचरा", "कूड़ा"]
        },
        {
            type: "Drainage Issue",
            words: ["drainage", "drain", "sewage", "మురుగు", "డ్రైనేజ్", "नाली"]
        },
        {
            type: "Broken Traffic Signal",
            words: ["traffic signal", "ట్రాఫిక్ సిగ్నల్", "सिग्नल"]
        }
    ];

    for (const category of categories) {
        if (category.words.some(word => value.includes(word))) {
            return category.type;
        }
    }

    return "Other";
}

function askQuestion() {
    const prompt = settings[getLanguage()].prompts[currentStep];

    showMessage("🤖 " + prompt);

    speakPrompt(prompt);

    startVoiceBtn.textContent = "🎙 Start Listening";
    startVoiceBtn.disabled = false;
}

function startListening() {
    if (!recognition || isListening) return;

    try {
        recognition.lang = settings[getLanguage()].code;
        recognition.start();

        isListening = true;
        startVoiceBtn.disabled = true;

        showMessage("🎤 " + getText("voiceListening"));

    } catch (error) {
        console.error(error);
        showMessage("Could not start microphone. Please try again.");
    }
}

function fillField(text) {
    const step = steps[currentStep];

    if (step === "name") {
        nameInput.value = text;
    }

    if (step === "location") {
        locationInput.value = text;
    }

    if (step === "description") {
        descriptionInput.value = text;

        const category = detectIssue(text);
        issueTypeInput.value = category;

        const otherIssue = document.getElementById("otherIssue");

        if (otherIssue) {
            otherIssue.style.display =
                category === "Other" ? "block" : "none";

            if (category === "Other") {
                otherIssue.value = text;
            }
        }
    }
}

if (!SpeechRecognition) {
    showMessage(
        "Speech recognition is unavailable. Please use an up-to-date version of Chrome."
    );

    startVoiceBtn.disabled = true;

} else {
    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = function() {
        isListening = true;
        startVoiceBtn.disabled = true;
        showMessage("🎤 Listening... Please speak now.");
    };

    recognition.onresult = function(event) {
        const transcript =
            event.results[0][0].transcript.trim();

        if (!transcript) {
            showMessage(getText("voiceError"));
            return;
        }

        fillField(transcript);

        showMessage("📝 " + transcript);

        currentStep++;

        if (currentStep < steps.length) {
            setTimeout(askQuestion, 1000);
        } else {
            const message = getText("voiceComplete");

            showMessage("✅ " + message);
            speakPrompt(message);

            startVoiceBtn.textContent = "🎙 Start Again";
            startVoiceBtn.disabled = false;
        }
    };

    recognition.onerror = function(event) {
        console.error("Speech recognition error:", event.error);

        isListening = false;
        startVoiceBtn.disabled = false;
        startVoiceBtn.textContent = "🎙 Try Again";

        const errors = {
            "not-allowed": "Microphone permission denied. Allow microphone access in Chrome settings.",
            "service-not-allowed": "Speech recognition service is not allowed.",
            "no-speech": "No speech detected. Please try speaking again.",
            "audio-capture": "No microphone detected. Check your microphone connection.",
            "network": "Speech recognition network error. Check your internet connection.",
            "language-not-supported": "This language is not supported by your browser."
        };

        showMessage(errors[event.error] || "Voice error: " + event.error);
    };

    recognition.onend = function() {
        isListening = false;
        startVoiceBtn.disabled = false;

        if (currentStep < steps.length) {
            startVoiceBtn.textContent = "🎙 Start Listening";
        }
    };

    startVoiceBtn.addEventListener("click", function() {

        if (currentStep >= steps.length) {
            currentStep = 0;

            nameInput.value = "";
            locationInput.value = "";
            descriptionInput.value = "";
            issueTypeInput.value = "";

            const otherIssue = document.getElementById("otherIssue");

            if (otherIssue) {
                otherIssue.value = "";
                otherIssue.style.display = "none";
            }
        }

        if (currentStep === 0) {
            const prompt = settings[getLanguage()].prompts[0];
            showMessage("🤖 " + prompt);
            speakPrompt(prompt);
        }

        startListening();
    });
}
