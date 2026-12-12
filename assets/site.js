// TODO: on launch, switch APP_STORE_URL to the real App Store link (https://apps.apple.com/app/idXXXXXXXXXX)
// and remove the "Free beta via TestFlight" notes from the pages. See docs/HANDOFF.md.
// Until then the button goes to the public TestFlight beta.
var APP_STORE_URL = "https://testflight.apple.com/join/DBxcRMQP"; // TestFlight public link; TODO: App Store URL at launch
document.getElementById("get").href = APP_STORE_URL;
