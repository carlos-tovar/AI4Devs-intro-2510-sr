// script.js

document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("reverseButton");
    const input = document.getElementById("inputString");
    const result = document.getElementById("result");

    button.addEventListener("click", function() {
        const reversed = reverseString(input.value);
        result.textContent = reversed;
    });

    function reverseString(str) {
        return str.split("").reverse().join("");
    }
});