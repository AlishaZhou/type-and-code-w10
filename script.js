console.log("hello world!")

function changeLetter(letter) {
	tester.textContent = letter;
}
// YOUR TASK: add another javascript function that takes an input 
// and changes a different css property for the tester text.


function changeColor() {
	let val = "0123456789ABCDEF";
	let col = "#";
	for (let i = 0; i < 6; i++){
		col +=  val[Math.floor(Math.random()*16)]
	}
	tester.style.color = col;
	buttonName.style.color = col;
}

let currentSize = 15
function changeFontSize(delta) {
	currentSize = currentSize + delta;

	if (currentSize < 5) {
		currentSize = 5;
	}

	tester.style.fontSize = `${currentSize}px`;

	console.log(currentSize);
}