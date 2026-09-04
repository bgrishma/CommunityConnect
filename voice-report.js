const startVoiceBtn =
document.getElementById("startVoiceBtn");

const voiceOutput =
document.getElementById("voiceOutput");

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

const recognition =
new SpeechRecognition();

recognition.lang = "en-IN";

recognition.continuous = false;

recognition.interimResults = false;

startVoiceBtn.addEventListener(
"click",
() => {

    recognition.start();

    voiceOutput.innerHTML =
    "🎤 Listening...";
});

recognition.onresult = function(event){

    const text =
    event.results[0][0].transcript;

    voiceOutput.innerHTML =
    "📝 " + text;

    autoFillComplaint(text);
};

function autoFillComplaint(text){

    document
    .getElementById("description")
    .value = text;

    const lower =
    text.toLowerCase();

    if(lower.includes("water")){

        document
        .getElementById("issueType")
        .value =
        "Water Leakage";
    }

    else if(
        lower.includes("road")
        ||
        lower.includes("pothole")
    ){

        document
        .getElementById("issueType")
        .value =
        "Road Damage";
    }

    else if(
        lower.includes("light")
    ){

        document
        .getElementById("issueType")
        .value =
        "Street Light Failure";
    }

    else if(
        lower.includes("garbage")
    ){

        document
        .getElementById("issueType")
        .value =
        "Garbage Collection";
    }
}