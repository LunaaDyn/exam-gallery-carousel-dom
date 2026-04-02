const pictures = [
	{
		artist: "Steve Green'hitch",
		date: "October 26 2016",
		title: "Mountain Lake",
		img: "assets/forest.jpg",
	},
	{
		artist: "John Rocks",
		date: "November 02 2026",
		title: "Pacfic Ocean",
		img: "assets/ocean.jpg",
	},
	{
		artist: "Suzy Fallia",
		date: "April 01 1999",
		title: "Oregon Falls",
		img: "assets/waterfall.jpg",
	},
	{
		artist: "Elisabeth Hickio",
		date: "March 12 2012",
		title: "Down The Road",
		img: "assets/hiking.jpg",
	},
	{
		artist: "Miranda Brand",
		date: "June 06 2018",
		title: "Mediteranean Sea",
		img: "assets/sea.jpg",
	},
];

// Elements

const $picturesBtns = document.querySelectorAll(".carousel-btn");

// Variables

let lastActive = 0;
let timer = 25;

// Events

for (let i = 0; i < $picturesBtns.length; i++) {
	$picturesBtns[i].addEventListener("click", () => {
		UpdateInfo(i);
		timer = 25;
	});
}

// Functions

function UpdateInfo(newActive) {
	$picturesBtns[lastActive].innerHTML = "";

	$picturesBtns[lastActive].classList.remove("carousel-btn-active");
	$picturesBtns[newActive].classList.add("carousel-btn-active");

	const div = document.createElement("div");
	const h3 = document.createElement("h3");
	const p = document.createElement("p");
	const h2 = document.createElement("h2");

	div.classList.add("carousel-btn-description");

	h3.textContent = pictures[newActive].artist;
	p.textContent = pictures[newActive].date;
	h2.textContent = pictures[newActive].title;

	$picturesBtns[newActive].append(div, h2);
	div.append(h3, p);

	lastActive = newActive;
}

function Timer() {
	let timerInterval = setInterval(() => {
		timer--;

		let nextActive = 0;

		if (timer === 0) {
			clearInterval(timerInterval);
			if (lastActive < pictures.length - 1) {
				nextActive = lastActive + 1;
			}

			UpdateInfo(nextActive);

			timer = 25;
			Timer();
		}
	}, 100);
}

Timer();
