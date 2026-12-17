// save HTML content as text (to be displayed when HTML is removed)
var contentDiv = document.getElementById("content");
var allElements = contentDiv.getElementsByTagName("*");
var allContent = "";
for (var i = 0; i < allElements.length; i++) {
	allContent = allContent + allElements[i].innerText;
};
var textOnly = document.getElementById("textOnly");

// toggle HTML
var htmlQ = true;
function addHTML () {
	var head = document.getElementsByTagName("head")[0];
	var button = document.getElementById("html");
	if (htmlQ) {
		// if HTML is already added, remove it
		contentDiv.style.display = "none";
		textOnly.innerText = allContent;
		button.style.backgroundColor = "lightgray";
	} else {
		// if HTML is not added, add it
		contentDiv.style.display = "block";
		textOnly.innerText = "";
		button.style.backgroundColor = "#628AD4";
	};
	htmlQ = !htmlQ;
}


// toggle CSS
var cssQ = true;
function addCSS () {
	var head = document.getElementsByTagName("head")[0];
	var button = document.getElementById("css");
	if (cssQ) {
		// if CSS is already linked, unlink it
		document.getElementById('csslink').remove();
		button.style.backgroundColor = "lightgray";
	} else {
		// if CSS is not linked, link it
		head.innerHTML += "<link rel='stylesheet' href='styles.css' id='csslink'></link>";
		button.style.backgroundColor = "#628AD4";
	};
	cssQ = !cssQ;
}


// toggle JS (initialize off)
var jsQ = false;
var jsButton = document.getElementById("js");
jsButton.style.backgroundColor = "lightgray";
function addJS () {
	jsQ = !jsQ;
	jsButton.style.backgroundColor = jsQ ? "#628AD4" : "lightgray";

	if (jsQ) {
		startClouds();
	} else {
		stopClouds();
	}

	// Keep the original weekly schedule toggle.
	collapse();
}


// collapse functionality for weekly schedules
function collapse () {
	// get an array of all of the "week" divs in the schedule
	var weeks = document.getElementsByClassName("week");

	//get the table of contents
	var toc = document.getElementById("toc");

	if (jsQ) {
		// for each week
		for (var w of weeks) {
			// add a toggle symbol to the heading for the week
			var heading = w.getElementsByTagName("h3")[0];
			heading.innerText = heading.innerText + " ▲";
			heading.style = "cursor: pointer";

			// trigger the show function when the week's div is clicked
			w.onclick = show;
			w.click();
		}

		// hide the manual table of contents
		toc.style.display = "none";
	} else {
		// remove toggle symbol and un-collapse each week
		for (var w of weeks) {
			var heading = w.getElementsByTagName("h3")[0];
			heading.innerText = heading.innerText.replace(/\s*[▲▼]\s*$/, "");
			var div = w.getElementsByTagName("div")[0]
			div.style.display = "block";
			w.onclick = null;
			heading.style.cursor = "";
		}

		// show the manual table of contents
		toc.style.display = "block";
	}
}

function show() {
	// get the div that holds the week's content and its heading
	var div = this.getElementsByTagName("div")[0];
	var heading = this.getElementsByTagName("h3")[0];

	// toggle between hidden and displayed and heading symbol
	if (div.style.display == "none") {
		div.style.display = "block";
		heading.innerText = heading.innerText.replace("▼", "▲");
	} else {
		div.style.display = "none";
		heading.innerText = heading.innerText.replace("▲", "▼");
	}
}

// ---- Super Mario pixel clouds (p5.js, instance mode) ----
const PIXEL_SIZE = 5;
const FRAME_DURATION = 400; // milliseconds per original GIF frame
const SCROLL_STEP = 3;      // source pixels per frame
const WORLD_WIDTH = 512;
const SOURCE_HEIGHT = 240;
const FRAME_COUNT = 171;

// . = transparent sky, K = black, W = white, B = blue
const SMALL_CLOUD = [
  "..............KKKK..............",
  ".............KWWWWK.............",
  "...........KKWWWWWWK............",
  "..........KWWWWWWWWK.K..........",
  "..........KWWWWWWWWWKWK.........",
  "..........KWWWWWWBWWWWWK........",
  ".........KWWWBBWWWBWWWWK........",
  "........KWWWBWWWWWWWWWWK........",
  ".....KKKWWWWWWWWWWWWWWWWKK......",
  "....KWWWWWWWWWWWWWWWWWWWWWK.....",
  "...KWWWWWWWWWWWWWWWWWWWWWWWK....",
  "...WWWWWWWWWWWWWWWWWWWWWWWWK.K..",
  ".KKWWWWWWWWWWWWWWWWWWWWWWWWWKWK.",
  "KWWWWWWWWWWWWWWWWWWWWWWWWBWWWWWK",
  "KWWWWWWWWWWWWWWWWWWWWWWWWWBWWWWK",
  ".KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK",
  "..KWWBWWWWWWWWWWWBWWWWWWWWWWWK..",
  "...KWWBWWBWWWWWWBWWWWWWWWWWWWWK.",
  "....KWWBBBBWWWBBBBWWWWBWWWWWWWWK",
  "....KWWWWWBBBBBBWBBBBBWWWWWWWWW.",
  ".....KKKWWWWBBWWWWBBBWWWWWWWWKK.",
  "........KWWWWWWKWWWWWWWWKWWKK...",
  ".........KKWWWK.KKWWWWKK.KK.....",
  "...........KKK....KKKK.........."
];

const LARGE_CLOUD = [
  "..............KKKK............KKKK............KKKK..............",
  ".............KWWWWK..........KWWWWK..........KWWWWK.............",
  "...........KKWWWWWWK.......KKWWWWWWK.......KKWWWWWWK............",
  "..........KWWWWWWWWK.K....KWWWWWWWWK.K....KWWWWWWWWK.K..........",
  "..........KWWWWWWWWWKWK...KWWWWWWWWWKWK...KWWWWWWWWWKWK.........",
  "..........KWWWWWWBWWWWWK..KWWWWWWBWWWWWK..KWWWWWWBWWWWWK........",
  ".........KWWWBBWWWBWWWWK.KWWWBBWWWBWWWWK.KWWWBBWWWBWWWWK........",
  "........KWWWBWWWWWWWWWWKKWWWBWWWWWWWWWWKKWWWBWWWWWWWWWWK........",
  ".....KKKWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWKK......",
  "....KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK.....",
  "...KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK....",
  "...WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK.K..",
  ".KKWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWKWK.",
  "KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWBWWWWWK",
  "KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWBWWWWK",
  ".KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK",
  "..KWWBWWWWWWWWWWWBWWWWWWWWWWWWWWWBWWWWWWWWWWWWWWWBWWWWWWWWWWWK..",
  "...KWWBWWBWWWWWWBWWWWWWWWBWWWWWWBWWWWWWWWBWWWWWWBWWWWWWWWWWWWWK.",
  "....KWWBBBBWWWBBBBWWWWBWBBBWWWBBBBWWWWBWBBBWWWBBBBWWWWBWWWWWWWWK",
  "....KWWWWWBBBBBBWBBBBBWWWWBBBBBBWBBBBBWWWWBBBBBBWBBBBBWWWWWWWWW.",
  ".....KKKWWWWBBWWWWBBBWWWWWWWBBWWWWBBBWWWWWWWBBWWWWBBBWWWWWWWWKK.",
  "........KWWWWWWKWWWWWWWWKWWWWWWKWWWWWWWWKWWWWWWKWWWWWWWWKWWKK...",
  ".........KKWWWK.KKWWWWKK.KKWWWK.KKWWWWKK.KKWWWK.KKWWWWKK.KK.....",
  "...........KKK....KKKK.....KKK....KKKK.....KKK....KKKK.........."
];

const CLOUD_COLORS = {
  K: "#000000",
  W: "#FFFFFF",
  B: "#0084C6"
};

const clouds = [
  { x: 21,  y: 37,  sprite: SMALL_CLOUD },
  { x: 165, y: 69,  sprite: LARGE_CLOUD },
  { x: 77,  y: 109, sprite: SMALL_CLOUD },
  { x: 293, y: 179, sprite: SMALL_CLOUD },
  { x: 365, y: 43,  sprite: SMALL_CLOUD },
  { x: 405, y: 155, sprite: LARGE_CLOUD }
];

let cloudSketch = null;
let p5Loading = null;
let previousIsolation = null;

// Load p5 only when JS is enabled. Reuse the library on later toggles.
function loadP5() {
  if (typeof window.p5 === "function") return Promise.resolve(window.p5);
  if (!p5Loading) {
    p5Loading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/p5@1.11.13/lib/p5.min.js";
      script.onload = () => resolve(window.p5);
      script.onerror = () => {
        script.remove();
        p5Loading = null;
        reject(new Error("Could not load p5.js"));
      };
      document.body.appendChild(script);
    });
  }
  return p5Loading;
}

function startClouds() {
  loadP5().then(P5 => {
    // The button may have been turned off while p5 was loading.
    if (!jsQ || cloudSketch) return;

    // Keep the canvas above the body background and behind page content.
    previousIsolation = document.body.style.isolation;
    document.body.style.isolation = "isolate";

    cloudSketch = new P5(p => {
      let startTime;

      p.setup = function () {
        p.pixelDensity(1);
        const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
        canvas.id("mario-clouds");
        canvas.style("position", "fixed");
        canvas.style("top", "0");
        canvas.style("left", "0");
        canvas.style("z-index", "-1");
        canvas.style("pointer-events", "none");
        canvas.elt.setAttribute("aria-hidden", "true");
        p.noStroke();
        p.noSmooth();
        startTime = p.millis();
      };

      p.draw = function () {
        p.clear(); // Sky/background color remains controlled by styles.css.
        const frame = Math.floor((p.millis() - startTime) / FRAME_DURATION) % FRAME_COUNT;
        const offset = frame * SCROLL_STEP;
        const worldWidth = WORLD_WIDTH * PIXEL_SIZE;

        for (const cloud of clouds) {
          const x = ((cloud.x - offset) % WORLD_WIDTH + WORLD_WIDTH) % WORLD_WIDTH * PIXEL_SIZE;
          const y = Math.max(0, Math.min(Math.floor(cloud.y / SOURCE_HEIGHT * p.height), p.height - 24 * PIXEL_SIZE));
          const spriteWidth = cloud.sprite[0].length * PIXEL_SIZE;

          for (let drawX = x - worldWidth; drawX < p.width; drawX += worldWidth) {
            if (drawX + spriteWidth <= 0) continue;
            drawPixelCloud(p, drawX, y, cloud.sprite);
          }
        }
      };

      p.windowResized = function () {
        p.resizeCanvas(p.windowWidth, p.windowHeight);
      };
    }, document.body);
  }).catch(error => {
    console.error("Cloud animation:", error);
    stopClouds();
  });
}

function stopClouds() {
  if (cloudSketch) {
    cloudSketch.remove();
    cloudSketch = null;
  }
  if (previousIsolation !== null) {
    document.body.style.isolation = previousIsolation;
    previousIsolation = null;
  }
}

function drawPixelCloud(p, startX, startY, sprite) {
  for (let row = 0; row < sprite.length; row++) {
    for (let col = 0; col < sprite[row].length; col++) {
      const pixel = sprite[row][col];
      if (pixel === ".") continue;
      p.fill(CLOUD_COLORS[pixel]);
      p.rect(startX + col * PIXEL_SIZE, startY + row * PIXEL_SIZE,
             PIXEL_SIZE, PIXEL_SIZE);
    }
  }
}
