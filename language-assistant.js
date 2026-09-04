function speak(text){

    if(!aiEnabled){
    return;
}

    speechSynthesis.cancel();

    const speech =
    new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";

    speech.rate = 1;

    speech.volume = 1;

    speech.pitch = 1;

    speechSynthesis.speak(speech);

}

window.selectLanguage = function(language){

    localStorage.setItem(
        "communityLanguage",
        language
    );

    document.getElementById(
        "languagePopup"
    ).style.display = "none";

    speechSynthesis.cancel();

    setTimeout(() => {

        let speechText = "";
        let speechLang = "";

        if(language === "english"){

            speechText =
            "Welcome to Community Connect. How can I help you today?";

            speechLang =
            "en-US";

        }

        else if(language === "telugu"){

            speechText =
            "నమస్కారం. కమ్యూనిటీ కనెక్ట్ కి స్వాగతం. మీ సమస్యను చెప్పండి.";

            speechLang =
            "te-IN";

        }

        else if(language === "hindi"){

            speechText =
            "नमस्ते। कम्युनिटी कनेक्ट में आपका स्वागत है।";

            speechLang =
            "hi-IN";

        }

        const speech =
        new SpeechSynthesisUtterance(
            speechText
        );

        speech.lang =
        speechLang;

        speech.rate = 1;

        speech.pitch = 1;

        speech.volume = 1;

        speechSynthesis.speak(
            speech
        );

    }, 500);

};

window.onload = () => {

    document
    .getElementById("languagePopup")
    .style.display = "flex";

};

window.changeLanguage = function(){

    document
    .getElementById("languagePopup")
    .style.display = "flex";

};

let aiEnabled = true;

window.toggleAI = function(){

    aiEnabled = !aiEnabled;

    const button =
    document.getElementById(
        "aiToggleBtn"
    );

    if(aiEnabled){

        button.innerHTML =
        "🔊 AI Assistant ON";

    }

    else{

        speechSynthesis.cancel();

        button.innerHTML =
        "🔇 AI Assistant OFF";

    }

};

window.showVoices = function () {

    const voices = speechSynthesis.getVoices();

    console.log("Available Voices:");

    voices.forEach((voice) => {
        console.log(
            voice.name,
            voice.lang
        );
    });

};