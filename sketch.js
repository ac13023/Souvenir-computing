
let img;

let titleInput;
let diaryInput;

function setup() {
  createCanvas(600, 420);
  background(230, 220, 205);

  // Upload picture
  createFileInput(uploadImage).position(20, 440);

  // Add title
  titleInput = createInput("My Memory");
  titleInput.position(200, 440);

  // Add diary
  diaryInput = createInput("Write your story...");
  diaryInput.position(20, 470);
  diaryInput.size(300);

  // Save postcard
  let saveButton = createButton("Save Postcard");
  saveButton.position(350, 470);
  saveButton.mousePressed(savePostcard);
}

function uploadImage(file) {
  if (file.type === "image") {
    img = loadImage(file.data);
  }
}

function draw() {
  background(230, 220, 205);

  // Postcard background
  fill(250, 247, 238);
  noStroke();
  rect(80, 30, 440, 360);

  // Display picture
  if (img) {
    image(img, 110, 60, 380, 240);
  } else {
    fill(150);
    textAlign(CENTER);
    text("Upload your picture here", 300, 180);
  }

  // Display title
  fill(70, 60, 50);
  textAlign(CENTER);
  textSize(22);
  text(titleInput.value(), 300, 335);

  // Display diary
  textSize(13);
  text(diaryInput.value(), 300, 365);
}

function savePostcard() {
  saveCanvas("my-postcard", "png");
}
