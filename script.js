
//version 0.2

//creating global constant variables sourceText and textDisplay

const sourceText = document.getElementById("sourceText");
const textDisplay = document.getElementById("textDisplay");

//creating global constant variables wpmDisplay and accuracyDisplay

const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");

//creating global constant variable for startButton

const startButton = document.querySelector(".start-btn");

//creating global mutable variables: testStarted, startTime, source, currentIndex, and typedHistory

let testStarted = false;
let startTime;
let source = "";
let currentIndex = 0;
let typedHistory = [];

//what happens when test is started

function startTest() {

    source = sourceText.value;  //updates global variable source and sets to the value of sourceText

    //runs a check that user has pasted in text
    if (source.trim().length === 0) {
        alert("Please paste some text first.");
        return;
    }

    //changes testStarted global variable to true to indicate typing test is running
    testStarted = true;

    //takes sourceText and makes sourceText the background and read-only
    sourceText.style.display = "none";
    textDisplay.style.display = "block";
    sourceText.readOnly = true;
    sourceText.style.backgroundColor = "#f0f0f0";
    sourceText.style.color = "#666";
    startTime = new Date();  //creates a startTime variable, locally

    //sets mutable variables to starting point, locally
    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100";

    //resets array of typedHistory to an empty array
    typedHistory = [];
    renderText(""); //run function renderText to ensure user starts with blank start
    textDisplay.focus(); //returns keyboard focus to typing area
       
}

function renderText(typed) {

    let html = "";

    for (let i = 0; i < source.length; i++) { //starts counter and if count is less than the length of the source (pasted text) continue
    //does 3 things, 1. initialize counter, 2. determines whether another iteration occurs, 3. increases counter by 1 with each iteration of source.length

        if (i < typed.length) {

            if (typed[i] === source[i]) { //another counter for correct;y typed values
                html += `<span class="correct">${source[i]}</span>`;
            } else { //another counter for incorrectly typed values
                html += `<span class="incorrect">${source[i]}</span>`;
            }

        } else if (i === typed.length) { //when counter is referencing pasted text(source) this is the current value to be typed

            html += `<span class="current">${source[i]}</span>`;

        } else { //counter + 1 and up to source gets remaining classification

            html += `<span class="remaining">${source[i]}</span>`;
        }
    }

    textDisplay.innerHTML = html; //builds html page with content compared to original source text
}

function updateStats() {

    if (!testStarted) return; //checks if test started, if not, nothing happens
    const typed = typedHistory.join(""); //creates local variable "typed" set equal to typed history

    /*
    let correct = ""; //creates correct variable locally and sets to empty string
    let incorrect = ""; //creates incorrect variable locally and sets to empty string
    let remaining = ""; //creates remaining variable locally and sets to empty string
    */

    let correctChars = 0; //creates correctChars variable and sets to int 0

    for (let i = 0; i < typedHistory.length; i++) { //for loop comparing typedHistory array with source string using currentIndex index
        if (typedHistory[i] === source[i]) {
            correctChars++; //updates correctChars for every correct character with + 1
        }
    }

    const accuracy = //creates local variable accuracy
        typedHistory.length === 0 //checks whether the user has started typing
            ? 100 //if no characters typed accuracy is set to 100 to avoid dividing by 0
            : Math.round((correctChars / typed.length) * 100); //correctChars divided by typed.length then multiplied by 100 to get percentage stored in accuracy

    const minutes = //creates local variable minutes and sets equal to time elapsed in minutes
        (new Date() - startTime) / 1000 / 60;

    const wordsTyped = correctChars / 5; //creates local variable of wordsTyped equal to correctChars divided by 5, so estimation of words

    const wpm = //creates local variable of wpm and sets value to ~words per minute typed
        minutes > 0
            ? Math.round(wordsTyped / minutes)
            : 0;

    accuracyDisplay.textContent = accuracy; //accuracy display(accuracyDisplay) on html page is updated with local variable accuracy
    wpmDisplay.textContent = wpm;

    if (typedHistory.length >= source.length) { //if typedHistory becomes greater or equal to source length test is over
        testStarted = false; //sets testStarted back to false

        alert( //results of test displayed
            `Finished!\n\nWPM: ${wpm}\nAccuracy: ${accuracy}%`
        );

    typedHistory = [];
    source = "";

    sourceText.value = "";
    sourceText.readOnly = false;
    
    sourceText.style.display = "block";
    textDisplay.style.display = "none";
    
    sourceText.focus();
    }
    renderText(typed);

}

startButton.addEventListener("click", startTest);
textDisplay.addEventListener("keydown", (e) => {

    if (!testStarted) return;

    if (e.key === "Backspace") { //backspace key hit removes last value in array and doesn't add to counters
        typedHistory.pop();
        renderText(typedHistory.join(""));
        updateStats();
        return;
    }

    if (e.key.length > 1) {
        return;
    }

    typedHistory.push(e.key);

    renderText(typedHistory.join(""));

    updateStats(); //calls updateStats function
});
/*
    if (e.key === "Shift") {

    typedHistory();

    renderText(typedHistory.join(""));

    return;

textDisplay.addEventListener("input", updateStats);
*/
