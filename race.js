// render tortoise and hare symbols
// trigger the move of the tortoise and the hare every second
// render the track again with new positions
// when one of the animals reaches the end of the track, show result

const startBtn = document.getElementById("startBtn");
const messageEl = document.getElementById("message");
const trackEl = document.getElementById("track");

const TRACK_LENGTH = 70;

let tortoisePosition = 1;
let harePosition = 1;
let raceIntervalId = null;

startBtn.addEventListener("click", startRace);
// start the race with a button click
function startRace() {
    tortoisePosition = 1;
    harePosition = 1;
    messageEl.textContent = "DER' DEM GO!!";

    startBtn.disabled = true;

    if (raceIntervalId !== null) {
        clearInterval(raceIntervalId);
    }
    // fix the position if they go beyond the race track
    raceIntervalId = setInterval(raceStep, 500);
}

function raceStep() {
    moveTortoise(); // move the tortoise randomly every second
    moveHare(); // move the hare randomly every second
    clampPosition(); // fix the position if they go beyond the race track
    renderTrack(); //render the track again with the new positions

    if (
        tortoisePosition >= TRACK_LENGTH ||
        harePosition >= TRACK_LENGTH
    ) {
        clearInterval(raceIntervalId);
        raceIntervalId = null;
        startBtn.disabled = false;
        showResult();
    }
}

function moveTortoise() {
    // random interger 1-10
    let roll = Math.floor(Math.random() * 10) + 1;

    if (roll >= 1 && roll <= 5) {
        // 1-5 fast plod
        tortoisePosition += 4;
    } else if (roll >= 6 && roll <= 7) {
        //6-7 slip
        tortoisePosition -= 5;
    } else {
        //8-10 plod
        tortoisePosition += 1;
    }
}

function moveHare() {
    // random interger 1-10
    let roll = Math.floor(Math.random() * 10) + 1;

    if (roll >= 1 && roll <= 5) {
        // 1-5 fast plod
        harePosition += 4;
    } else if (roll >= 6 && roll <= 7) {
        //6-7 slip
        harePosition -= 5;
    } else {
        //8-10 plod
        harePosition += 1;
    }
}

function clampPosition() {
    // fit the position within the track
    const MIN_POSITION = 1;
    const MAX_POSITION = TRACK_LENGTH;

    tortoisePosition = Math.min(
        MAX_POSITION,
        Math.max(MIN_POSITION, tortoisePosition),
    );

    harePosition = Math.min(
        MAX_POSITION,
        Math.max(MIN_POSITION, harePosition),
    );
}

function renderTrack() {
    trackEl.innerHTML = ``;
    for (let i = 1; i <= TRACK_LENGTH; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        const isTortoiseHere = tortoisePosition === i;
        const isHareHere = harePosition === i;

        if (isTortoiseHere && isHareHere) {
            cell.textContent = "💥";
            cell.classList.add("both");
        } else if (isTortoiseHere) {
            cell.textContent = "🐢";
            cell.classList.add("tortoise");
        } else if (isHareHere) {
            cell.textContent = "🐇";
            cell.classList.add("hare");
        }
        trackEl.appendChild(cell);
    }
}

function showResult() {
    if (
        tortoisePosition >= TRACK_LENGTH &&
        harePosition >= TRACK_LENGTH
    ) {
        messageEl.textContent = "its a tie";
        console.log("tie");
    } else if (tortoisePosition >= TRACK_LENGTH) {
        messageEl.textContent = "turtle";
        score("tortoise");
        console.log("turtle");
    } else if (harePosition >= TRACK_LENGTH) {
        messageEl.textContent = "hare";
        score("hare");
        console.log("rabbit")
    } else {
        messageEl.textContent = "race over";
        console.log("race over");
    }
}


renderTrack();

// add scoreboard system to game to track wins

const scoreboard = document.createElement("div");
scoreboard.className = "scoreboard";
// create DOM element for scoreboard w/ class attribute
// 'add class attribute to DOM element' https://stackoverflow.com/questions/1115310/how-can-i-add-a-class-to-a-dom-element-in-javascript
trackEl.before(scoreboard);
// append element after another 
// https://developer.mozilla.org/en-US/docs/Web/API/Element/after


let tortoiseWins = 0;
let hareWins = 0;

// strings to track wins for each

function score(winner){
    if(winner === "hare") {
        hareWins++
    } else if (winner === "tortoise") {
        tortoiseWins++
    }

    scoreboard.innerHTML = `
    <h3>score</h3>
    <p>Tortoise: ${tortoiseWins}</p>
    <p>Hare: ${hareWins}</p>
    `
}

// function to update the score

score();