const heartButton = document.querySelector("#heart-button");
const heartMessage = document.querySelector("#heart-message");

const affirmations = [
  "IN MYSELF. IN THE PROCESS.",
  "GROWTH TAKES TIME.",
  "I AM ALLOWED TO BEGIN AGAIN.",
  "NOT EVERYTHING NEEDS AN ANSWER.",
  "SMALL STEPS ARE STILL STEPS.",
  "I CAN TRUST MY OWN PACE.",
  "UNCERTAINTY DOES NOT MEAN FAILURE.",
  "I AM SLOWLY BECOMING.",
  "I DON'T HAVE TO FIGURE IT ALL OUT.",
];

let currentMessage = 0;

heartButton.addEventListener("click", () => {
  currentMessage = (currentMessage + 1) % affirmations.length;

  heartMessage.textContent = affirmations[currentMessage];
});
