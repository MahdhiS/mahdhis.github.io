// Magnus, the chess knight in the bottom right corner.
// He pops up by himself only twice: soon after the page opens, and at the end of the page.
// A click shows the next message. The x closes the message, and then he only talks when he is clicked.

// To change what he says, change this list. The text can have HTML, like <b> and links.
// "move" is what Magnus does with the message (see style.css). Without it, he only nods.
// &nbsp; is a space that keeps the emoji on the same line as the last word.
const messages = [
  {
    title: "Meet Magnus",
    text: "Hi! I'm Magnus, Mahdhi's chess knight ♞ Click me to discover why he built his projects. I'll show you around!",
  },
  {
    title: "Shelfcast: the problem",
    text: "Order too much food, and shops waste money. Order too little, and they miss sales. Mahdhi wanted to help solve this problem. So he built <b>Shelfcast</b>, using an <b>ELT pipeline</b>, a <b>dbt data warehouse</b> and <b>LightGBM</b> forecasts, on 125 million rows of sales.&nbsp;🛒",
  },
  {
    title: "Shelfcast: the results",
    text: "So, did it work? Yes! On a <b>test set</b> the model had never seen before, Shelfcast reduced unsold units by <b>20.3%</b> compared to a 4-week average <b>baseline</b>. Less waste, better ordering!&nbsp;📉",
  },
  {
    title: "Shelfcast: data quality",
    text: "A model can get a good score by accidentally using information it shouldn't have. This is called <b>data leakage</b>. Mahdhi checked <b>157 million feature rows</b> to make sure this didn't happen. Not a single row failed the check!&nbsp;✅",
  },
  {
    title: "Shelfcast: the hidden mistake",
    move: "search",
    text: "Here is something that isn't on this page. The weather data had one town in the wrong place: a village with the same name. Every <b>automatic check</b> passed. Mahdhi found the mistake because he also looked at all 22 locations himself.&nbsp;🔍",
  },
  {
    title: "KitchenRadar: the problem",
    text: "New York City cannot inspect every restaurant. In one year, about <b>3 in 10 restaurants went without an inspection</b>. Mahdhi is building <b>KitchenRadar</b> to help inspectors decide which restaurants to check first.&nbsp;🍽️",
  },
  {
    title: "KitchenRadar: why Recall@300?",
    text: "Mahdhi counted the initial inspections in each of the last 52 weeks. The <b>median</b> was 306.5, so the city can do about 300 a week. That's why he chose <b>Recall@300</b>: of all the restaurants with a bad score, how many were in the top 300 of the list?&nbsp;🎯",
  },
  {
    title: "KitchenRadar: the discovery",
    move: "shake",
    text: "Before building a model, Mahdhi first explored the data. He <b>profiled 296,005 rows</b> and found something concerning. After <b>4,444 inspections with a poor score</b>, about <b>74% had no new initial inspection within a year</b>.&nbsp;😳",
  },
  {
    title: "Hotel booking cancellations",
    text: "People book hotel rooms and sometimes cancel. This makes planning difficult for hotels! Mahdhi led a team of four that built a prediction system using <b>XGBoost</b> and <b>K-Means</b>. On unseen test data, their proposed deposit rule identified <b>66% of cancellations</b> (<b>recall</b>).&nbsp;🏨",
  },
  {
    title: "Hotel bookings: the lost money",
    text: "Mahdhi used <b>K-Means</b> to group the bookings. In the training data, one group (long planned holidays) was only <b>37.6%</b> of the bookings. But it was <b>68.6%</b> of the money lost to cancellations!&nbsp;💸",
  },
  {
    title: "SLIIT CodeFest Datathon",
    move: "cheer",
    text: "Over <b>100 teams</b> took part in the SLIIT CodeFest Datathon 2026. Mahdhi and his team finished in <b>2nd place</b>!&nbsp;🥈",
  },
  {
    title: "Say hello!",
    move: "bow",
    text: "Have a question about a project or just want to say hi? I'd love to answer, but I'm a horse. Typing isn't exactly my strength!&nbsp;😄 Send Mahdhi a message on <a href='https://www.linkedin.com/in/mahdhi-shafraz/'>LinkedIn</a> or by <a href='mailto:mahdhi.dev@gmail.com'>email</a>. He'd love to hear from you!",
  },
];

const firstWait = 6000;    // milliseconds before the first message
const timePerWord = 400;   // a longer message stays longer

const knight = document.querySelector(".knight");
const horse = knight.querySelector(".horse");
const title = knight.querySelector("strong");
const text = knight.querySelector("p");
const counter = knight.querySelector(".counter");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasMouse = window.matchMedia("(hover: hover)").matches;
let next = 0;   // the position of the next message in the list
let timer;

function showMessage(position) {
  const message = messages[position];
  title.textContent = message.title;
  text.innerHTML = message.text;
  counter.textContent = (position + 1) + " / " + messages.length;

  // An animation only plays again if its class is removed and added back.
  // Reading offsetWidth makes the browser notice that it was removed.
  knight.classList.remove("talking");
  knight.offsetWidth;
  knight.classList.add("talking");
  knight.dataset.move = message.move || "nod";

  if (message.move === "cheer" && !reduceMotion) {
    throwConfetti();
  }

  const words = text.textContent.split(" ").length;
  clearTimeout(timer);
  timer = setTimeout(hideMessage, 5000 + words * timePerWord);
}

function showNextMessage() {
  showMessage(next);
  next = (next + 1) % messages.length;   // after the last message, go back to the first
}

function hideMessage() {
  // Wait if someone has the mouse on the message or is using the keyboard on it
  const isMouseOnIt = hasMouse && knight.matches(":hover");
  const isKeyboardOnIt = knight.querySelector(":focus-visible") !== null;
  if (isMouseOnIt || isKeyboardOnIt) {
    timer = setTimeout(hideMessage, 2000);
  } else {
    knight.classList.remove("talking");
  }
}

// Small squares fly up from Magnus and fall down
function throwConfetti() {
  const colours = ["#ffd23f", "#1546c0", "#b4c5ea", "#ffb3b3"];

  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.background = colours[i % colours.length];
    horse.append(piece);

    const x = Math.random() * 160 - 110;    // from 110 pixels left to 50 pixels right
    const y = -60 - Math.random() * 110;    // from 60 to 170 pixels up
    const flight = piece.animate([
      { transform: "translate(0, 0)", opacity: 1 },
      { transform: `translate(${x}px, ${y}px)`, opacity: 1, offset: 0.4 },
      { transform: `translate(${x * 1.3}px, 60px)`, opacity: 0 },
    ], { duration: 1500, delay: 400, easing: "ease-out", fill: "both" });
    flight.onfinish = () => piece.remove();
  }
}

function closeMessage() {
  clearTimeout(timer);
  knight.classList.remove("talking");
  horse.focus();
  sessionStorage.setItem("knightQuiet", "yes");   // remembered until the tab is closed
}

function mayPopUp() {
  // Not for people who turned animations off, or who closed a message before
  return !reduceMotion && sessionStorage.getItem("knightQuiet") !== "yes";
}

knight.hidden = false;
horse.addEventListener("click", showNextMessage);
knight.querySelector(".close").addEventListener("click", closeMessage);

if (mayPopUp()) {
  timer = setTimeout(showNextMessage, firstWait);
}

// At the end of the page, show the last message once
const footerObserver = new IntersectionObserver(function (entries) {
  if (entries[0].isIntersecting) {
    footerObserver.disconnect();
    if (mayPopUp()) {
      showMessage(messages.length - 1);
    }
  }
});
footerObserver.observe(document.querySelector("footer"));
