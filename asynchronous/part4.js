const adviceElement = document.getElementById("advice");
const getAdviceBtn = document.getElementById("getAdviceBtn");

// Fetch and display advice
async function fetchAdvice() {
  try {
    // Fetch data from API
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();

    // Update the advice paragraph
    adviceElement.textContent = `"${data.slip.advice}"`;
  } catch (error) {
    // Handle any errors
    adviceElement.textContent = "Oops! Something went wrong. Try again!";
    console.error("Error fetching advice:", error);
  }
}

// Fetch advice on button click
getAdviceBtn.addEventListener("click", fetchAdvice);

// Fetch advice when the page loads
window.addEventListener("DOMContentLoaded", fetchAdvice);
