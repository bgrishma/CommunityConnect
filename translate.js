import { translations }
from "./translation.js";

const language =
localStorage.getItem(
"communityLanguage"
) || "english";

const data =
translations[language];

if(data){

const setText = (id,text)=>{

const element =
document.getElementById(id);

if(element){
element.innerText = text;
}

};

setText("heroTitle",data.heroTitle);
setText("heroDescription",data.heroDescription);

setText("reportBtn",data.reportIssue);
setText("learnBtn",data.learnMore);

setText("navHome",data.navHome);
setText("navReport",data.navReport);
setText("navTrack",data.navTrack);
setText("navCommunity",data.navCommunity);
setText("navAbout",data.navAbout);

setText("signInBtn",data.signIn);

setText("aiTitle",data.aiTitle);
setText("aiReady",data.aiReady);

setText("aiMessage1",data.aiMessage1);
setText("aiMessage2",data.aiMessage2);
setText("aiMessage3",data.aiMessage3);

setText("voiceButton",data.voiceButton);
setText("muteButton",data.muteButton);

setText("feature1",data.feature1);
setText("feature2",data.feature2);
setText("feature3",data.feature3);
setText("feature4",data.feature4);

}