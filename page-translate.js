
import { translations } from "./translation.js";

function translatePage() {
    const language =
        localStorage.getItem("communityLanguage") || "english";

    const data = translations[language] || translations.english;

    const languageCodes = {
        english: "en",
        telugu: "te",
        hindi: "hi"
    };

    document.documentElement.lang = languageCodes[language] || "en";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (data[key] !== undefined) {
            element.textContent = data[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;

        if (data[key] !== undefined) {
            element.placeholder = data[key];
        }
    });

    document.querySelectorAll("[data-i18n-title]").forEach(element => {
        const key = element.dataset.i18nTitle;

        if (data[key] !== undefined) {
            element.title = data[key];
        }
    });

    // Update the document title if a translated title is provided.
    if (data.pageTitle) {
        document.title = data.pageTitle;
    }
}

window.translatePage = translatePage;

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", translatePage);
} else {
    translatePage();
}

window.addEventListener("languageChanged", translatePage);
