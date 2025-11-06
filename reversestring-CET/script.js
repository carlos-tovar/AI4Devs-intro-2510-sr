// script.js

const input = document.getElementById("inputString");
const result = document.getElementById("result");
const button = document.getElementById("reverseButton");

// Update reversed string in real time
input.addEventListener("input", () => {
    result.textContent = reverseString(input.value);
});

// Optional: still support button click
button.addEventListener("click", () => {
    result.textContent = reverseString(input.value);
});

function reverseString(str) {
    return str.split("").reverse().join("");
}
