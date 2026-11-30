
import { translations } from "./translation.js";

function applyTranslations() {
    const language =
        localStorage.getItem("communityLanguage") || "english";

    const data = translations[language];

    if (!data) {
        console.error("Translations not found for:", language);
        return;
    }

    // Set the page language.
    const languageCodes = {
        english: "en",
        telugu: "te",
        hindi: "hi"
    };

    document.documentElement.lang =
        languageCodes[language] || "en";

    // Safely update text only when a translation exists.
    const setText = (id, text) => {
        const element = document.getElementById(id);

        if (element && text !== undefined && text !== null) {
            element.innerText = text;
        }
    };

    setText("heroTitle", data.heroTitle);
    setText("heroDescription", data.heroDescription);

    setText("reportBtn", data.reportIssue);
    setText("learnBtn", data.learnMore);

    setText("navHome", data.navHome);
    setText("navReport", data.navReport);
    setText("navTrack", data.navTrack);
    setText("navCommunity", data.navCommunity);
    setText("navAbout", data.navAbout);

    setText("signInBtn", data.signIn);

    setText("aiTitle", data.aiTitle);
    setText("aiReady", data.aiReady);

    setText("aiMessage1", data.aiMessage1);
    setText("aiMessage2", data.aiMessage2);
    setText("aiMessage3", data.aiMessage3);

    setText("voiceButton", data.voiceButton);
    setText("muteButton", data.muteButton);

    setText("feature1", data.feature1);
    setText("feature2", data.feature2);
    setText("feature3", data.feature3);
    setText("feature4", data.feature4);
}

// Make the function available to other scripts.
window.applyTranslations = applyTranslations;

// Run when the page is ready, including if this module loads late.
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyTranslations);
} else {
    applyTranslations();
}

// Run again whenever the user changes the language.
window.addEventListener("languageChanged", applyTranslations);
