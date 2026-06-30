const dog = document.querySelector(".dog");
const button = document.querySelector("#treatButton");
const message = document.querySelector("#puppyMessage");

const messages = [
  "냠냠! 고마워요, 왈왈!",
  "꼬리가 더 빠르게 흔들려요!",
  "행복 충전 완료!",
  "한 번 더 간식 줄래요?"
];

let messageIndex = 0;

button.addEventListener("click", () => {
  dog.classList.add("is-excited");
  message.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  window.setTimeout(() => {
    dog.classList.remove("is-excited");
  }, 900);
});
