let quotes = [ 
  // Circular Ruins
  "He wanted to dream a man; he wanted to dream him in minute entirety and impose him on reality.",
  "The stranger dreamed that he was in the center of a circular amphitheater which was more or less the burnt temple; clouds of taciturn students filled the tiers of seats; the faces of the farthest ones hung at a distance of many centuries and as high as the stars, but their features were completely precise.",
  "He dreamed an entire man--a young man, but who did not sit up or talk, who was unable to open his eyes. Night after night, the man dreamt him asleep.",
  "He dreamt it was alive, tremulous: it was not an atrocious bastard of a tiger and a colt, but at the same time these two fiery creatures and also a bull, a rose, and a storm.",
  "Gradually, he began accustoming him to reality.",
  "With relief, with humiliation, with terror, he understood that he also was an illusion, that someone else was dreaming him.",

  // Garden of Forking Paths
  "Century follows century, and things happen only in the present.",
  "Absurdly I held it and weighed it in my hand, to give myself courage.",
  "From my weakness I drew strength that never left me.",
  "Lost in these imaginary illusions I forgot my destiny - that of the hunted",
  "I leave to various future times, but not to all, my garden of forking paths.",

  // Book of Sand
  "Don't you want to know something of my past, which is the future awaiting you?",
  "Maybe the event was so strange I chose to forget it",
  "What's your memory like?",
  "The meeting was real, but the other man was dreaming when he conversed with me, and this explains how he was able to forget me",
];

let links = [
  "reading1.html#R1-Q1",
  "reading1.html#R1-Q2",
  "reading1.html#R1-Q3",
  "reading1.html#R1-Q4",
  "reading1.html#R1-Q5",
  "reading1.html#R1-Q6",

  "reading2.html#R2-Q1",
  "reading2.html#R2-Q2",
  "reading2.html#R2-Q3",
  "reading2.html#R2-Q4",
  "reading2.html#R2-Q5",

  "reading3.html#R3-Q1",
  "reading3.html#R3-Q2",
  "reading3.html#R3-Q3",
  "reading3.html#R3-Q4"
];


let container;
let placedBoxes = [];

function setup() {
  noCanvas();
  container = select('#quote-container');

  for (let i = 0; i < quotes.length; i++) {

    let quoteDiv = createA(links[i], quotes[i]);
    quoteDiv.class('quote');

    let size = random(0.7, 0.9);
    quoteDiv.style('font-size', size + 'em');

    container.child(quoteDiv);

    placeQuote(quoteDiv);

    setTimeout(() => {
      quoteDiv.addClass('show');
    }, i * 500);
  }
}

function placeQuote(quoteDiv) {

  let placed = false;
  let attempts = 0;
  let maxAttempts = 200;

  let containerRect = container.elt.getBoundingClientRect();

  let rect = quoteDiv.elt.getBoundingClientRect();
  let quoteWidth = rect.width;
  let quoteHeight = rect.height;

  while (!placed && attempts < maxAttempts) {
    attempts++;

    let padding = 20;

    let x = random(
      padding,
      containerRect.width - quoteWidth - padding
    );

    let y = random(
      padding,
      containerRect.height - quoteHeight - padding
    );

    quoteDiv.position(x, y);

    let newRect = quoteDiv.elt.getBoundingClientRect();
    placed = true;

    for (let b of placedBoxes) {
      if (
        newRect.left < b.right &&
        newRect.right > b.left &&
        newRect.top < b.bottom &&
        newRect.bottom > b.top
      ) {
        placed = false;
        break;
      }
    }

    if (placed) {
      placedBoxes.push(newRect);
    }
  }
}

function windowResized() {
  placedBoxes = [];

  let quotesDivs = selectAll('.quote');

  quotesDivs.forEach(q => q.position(0, 0));

  for (let i = 0; i < quotesDivs.length; i++) {
    placeQuote(quotesDivs[i]);
  }
}
