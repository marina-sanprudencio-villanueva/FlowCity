// Step-by-step case of the partners page.
// Without JavaScript the buttons stay hidden and all the steps are visible.

const nav = document.querySelector(".case-nav");
const buttons = nav.querySelectorAll("button");
const steps = document.querySelectorAll(".case-step");

// Shows one step, hides the rest and marks its button
function showStep(selected) {
  steps.forEach(function (step, i) {
    step.hidden = i !== selected;
  });
  buttons.forEach(function (button, i) {
    button.setAttribute("aria-pressed", i === selected);
  });
}

buttons.forEach(function (button, i) {
  button.addEventListener("click", function () {
    showStep(i);
  });
});

nav.hidden = false;
showStep(0);
