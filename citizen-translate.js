import { translations } from "./translation.js";

const language =
localStorage.getItem("communityLanguage")
|| "english";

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

setText("welcomeHeading",data.citizenWelcome);
setText("welcomeDescription",data.citizenDescription);

setText("dashboardMenu",data.dashboardMenu);
setText("submitReportMenu",data.submitReportMenu);
setText("trackReportsMenu",data.trackReportsMenu);
setText("statisticsMenu",data.statisticsMenu);
setText("settingsMenu",data.settingsMenu);
setText("profileMenu",data.profileMenu);
setText("logoutMenu",data.logoutMenu);

setText("totalReportsText",data.totalReportsText);
setText("resolvedText",data.resolvedText);
setText("progressText",data.progressText);
setText("pendingText",data.pendingText);

setText("analyticsHeading",data.analyticsHeading);

setText("resolvedComplaintsText",data.resolvedComplaintsText);
setText("progressAnalyticsText",data.progressAnalyticsText);
setText("pendingAnalyticsText",data.pendingAnalyticsText);

setText("myComplaintsHeading",data.myComplaintsHeading);

setText("recentReportsHeading",data.recentReportsHeading);

setText("notificationsHeading",data.notificationsHeading);

setText("quickActionsHeading",data.quickActionsHeading);

setText("newReportBtn",data.newReportBtn);

setText("trackBtn",data.trackBtn);

setText("contactBtn",data.contactBtn);

}