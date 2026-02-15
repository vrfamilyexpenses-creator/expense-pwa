// TODO (next step): paste your Google Form + Summary links here
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScXR89n9d3Yb3LO4YspLCctSAAz_JGmscvbk0PmOKgxaE5-1Q/viewform?usp=header";
const SUMMARY_URL = "https://docs.google.com/spreadsheets/d/18A1KrDM3_cGiFKSjrWq-tufHFJfvMpElLE5a9zwbQ5I/edit?usp=sharing";

document.getElementById("addExpenseBtn").href = FORM_URL;
document.getElementById("viewSummaryBtn").href = SUMMARY_URL;

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("Service Worker registered"))
    .catch(err => console.error("SW registration failed", err));
}
