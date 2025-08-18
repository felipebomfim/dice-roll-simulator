const buttonElement = document.getElementById("roll-btn");

const diceElement = document.getElementById("dice");

const rollHistory = [];

const rollHistoryElement = document.getElementById("roll-history");

function getRandomIntFrom1To6() {
	return Math.ceil(Math.random() * 6);
}

function fromIntToDiceElementString(i) {
	let code = 9855;
	return `&#${code + i};`;
}

function updateDiceValue() {
	const randomFrom1To6 = getRandomIntFrom1To6();
	const innerHtml = fromIntToDiceElementString(randomFrom1To6);
	diceElement.innerHTML = innerHtml;
}

function animateForASecond(){
    diceElement.classList.add("roll-animation");
	setTimeout(() => {
		diceElement.classList.remove("roll-animation");
	}, 1000);
}

function saveHistory(){
    rollHistory.push(diceElement.innerHTML);
}

function updateHistoryHTMLElement(){
    const li = document.createElement("li");
	li.innerHTML = `Roll ${rollHistory.length}: <span>${
		rollHistory[rollHistory.length - 1]
	}</span>`;
	rollHistoryElement.appendChild(li);
}

buttonElement.addEventListener("click", () => {
    animateForASecond();
	updateDiceValue();
    saveHistory();
    updateHistoryHTMLElement();
});
