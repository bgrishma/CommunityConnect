const assistantText =
document.getElementById("assistantText");

const voiceBtn =
document.getElementById("voiceBtn");

const muteBtn =
document.getElementById("muteBtn");

let muted = false;

function speak(text){

    if(muted) return;

    const speech =
    new SpeechSynthesisUtterance(text);

    speech.lang = "en-IN";

    speechSynthesis.speak(speech);

}

window.onload = () => {

    speak(
        "Welcome to Community Connect. I can help you report issues and navigate the website."
    );

};

muteBtn.onclick = () => {

    muted = !muted;

};

voiceBtn.onclick = () => {

    const recognition =
    new(window.SpeechRecognition ||
    window.webkitSpeechRecognition)();

    recognition.lang = "en-IN";

    recognition.start();

    recognition.onresult = (event) => {

        const command =
        event.results[0][0].transcript
        .toLowerCase();

        assistantText.innerHTML =
        command;

        if(command.includes("report")){

            window.location.href =
            "report.html";

        }

        if(command.includes("dashboard")){

            window.location.href =
            "citizen.html";

        }

    };

};