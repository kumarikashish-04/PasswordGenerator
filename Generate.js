//  1. Querying all required DOM elements
const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");
const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numberCheck = document.querySelector("#number");
const symbolCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateBtn");
const allCheckBoxes = document.querySelectorAll("input[type=checkbox]");
const symbols = "~!@#$%^&*()_+=-{}[]:;\"|'<`>,.?/";

//  2. Variables for logic
let password = "";
let passwordLength = 10;
let checkCount = 0;

//  3. Update UI slider and text
function handleSlider() {
  inputSlider.value = passwordLength;
  lengthDisplay.innerText = passwordLength;
}
handleSlider();

//  4. Utility Functions
function setIndicator(color) {
  indicator.style.backgroundColor = color;
}

function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function generateRandomNumber() {
  return getRndInteger(0, 9);
}

function generateLowerCase() {
  return String.fromCharCode(getRndInteger(97, 123));
}

function generateUpperCase() {
  return String.fromCharCode(getRndInteger(65, 91));
}

function generateSymbol() {
  const randNum = getRndInteger(0, symbols.length);
  return symbols.charAt(randNum);
}

//  5. Password Strength Calculation
function calcStrength() {
  let hasUpper = uppercaseCheck.checked;
  let hasLower = lowercaseCheck.checked;
  let hasNum = numberCheck.checked;
  let hasSym = symbolCheck.checked;

  if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
    setIndicator("#0f0"); // strong - green
  } else if ((hasUpper || hasLower) && (hasNum || hasSym) && passwordLength >= 6) {
    setIndicator("#ff0"); // medium - yellow
  } else {
    setIndicator("#f00"); // weak - red
  }
}

// 6. Copy to Clipboard Function
async function copyContent() {
  try {
    await navigator.clipboard.writeText(passwordDisplay.value);
    copyMsg.innerText = "Copied!";
  } catch (e) {
    copyMsg.innerText = "Failed!";
  }
  copyMsg.classList.add("active");
  setTimeout(() => {
    copyMsg.classList.remove("active");
  }, 2000);
}

//  7. Shuffle Password Function
function shufflePassword(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = getRndInteger(0, i + 1);
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array.join('');
}

//  8. Checkbox Handling
function handleCheckboxChange(){
    checkCount = 0;
    allCheckBoxes.forEach((checkbox) => {
        if(checkbox.checked){
            checkCount++;
        }
    });

    if(passwordLength < checkCount){
        passwordLength = checkCount; // also fix spelling here
        handleSlider();
    }
}


allCheckBoxes.forEach((checkbox) => {
  checkbox.addEventListener('change', handleCheckboxChange);
});

//  9. Slider Input
inputSlider.addEventListener("input", (e) => {
  passwordLength = e.target.value;
  handleSlider();
});

//  10. Copy Button
copyBtn.addEventListener("click", () => {
  if (passwordDisplay.value) copyContent();
});

//  11. Generate Button
generateBtn.addEventListener("click", () => {
  checkCount = 0;
  allCheckBoxes.forEach((checkbox) => {
    if (checkbox.checked) checkCount++;
  });

  if (checkCount === 0) {
    alert("Please check at least one checkbox.");
    return;
  }

  if (passwordLength < checkCount) {
    passwordLength = checkCount;
    handleSlider();
  }

  // Clear previous password
  password = "";

  let funcArr = [];
  if (uppercaseCheck.checked) funcArr.push(generateUpperCase);
  if (lowercaseCheck.checked) funcArr.push(generateLowerCase);
  if (symbolCheck.checked) funcArr.push(generateSymbol);
  if (numberCheck.checked) funcArr.push(generateRandomNumber);

  if (funcArr.length === 0) {
  alert("Please select at least one checkbox.");
  return;
}
  // Add at least one character from each selected type
  for (let i = 0; i < funcArr.length; i++) {
    password += funcArr[i]();
  }

  // Fill remaining characters
  for (let i = 0; i < passwordLength - funcArr.length; i++) {
    let randIndex = getRndInteger(0, funcArr.length);
    password += funcArr[randIndex]();
  }

  // Shuffle password
  password = shufflePassword(Array.from(password));

  // Display in UI
  passwordDisplay.value = password;

  // Update strength indicator
  calcStrength();
});
