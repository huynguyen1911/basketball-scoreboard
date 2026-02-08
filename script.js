let homeScore = 0;
let guestScore = 0;
let homeScoreEl = document.getElementById("home-score");
let guestScoreEl = document.getElementById("guest-score");
let homeScoreContainer = document.getElementById("home-score-container");
let guestScoreContainer = document.getElementById("guest-score-container");

homeScoreEl.textContent = homeScore;
guestScoreEl.textContent = guestScore;

function addHomePoints(points) {
  homeScore += points;
  homeScoreEl.textContent = homeScore;
  updateLeadingTeam();
}

function addGuestPoints(points) {
  guestScore += points;
  guestScoreEl.textContent = guestScore;
  updateLeadingTeam();
}

function resetScores() {
  homeScore = 0;
  guestScore = 0;
  homeScoreEl.textContent = homeScore;
  guestScoreEl.textContent = guestScore;
  updateLeadingTeam();
}

function updateLeadingTeam() {
  if (homeScore > guestScore) {
    homeScoreContainer.classList.add("leading");
    guestScoreContainer.classList.remove("leading");
  } else if (guestScore > homeScore) {
    guestScoreContainer.classList.add("leading");
    homeScoreContainer.classList.remove("leading");
  } else {
    homeScoreContainer.classList.remove("leading");
    guestScoreContainer.classList.remove("leading");
  }
}
