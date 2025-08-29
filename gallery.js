const displayedImg = document.querySelector('.displayed-img');
const thumbBar = document.querySelector('.thumb-bar');

const btn = document.querySelector('button');
const overlay = document.querySelector('.overlay');

// Array of online images
const imageFiles = [
  "https://picsum.photos/id/237/600/400", // Dog
  "https://picsum.photos/id/238/600/400", // Random
  "https://picsum.photos/id/239/600/400", // Random
  "https://picsum.photos/id/240/600/400", // Random
  "https://picsum.photos/id/241/600/400"  // Random
];

// Alt text for each image
const altText = {
  "https://picsum.photos/id/237/600/400": "Cute dog image",
  "https://picsum.photos/id/238/600/400": "Scenic view 1",
  "https://picsum.photos/id/239/600/400": "Scenic view 2",
  "https://picsum.photos/id/240/600/400": "Scenic view 3",
  "https://picsum.photos/id/241/600/400": "Scenic view 4"
};

// Loop through images
for (const file of imageFiles) {
  const newImage = document.createElement('img');
  newImage.setAttribute('src', file);
  newImage.setAttribute('alt', altText[file]);
  newImage.style.width = "20%"; // thumbnails
  thumbBar.appendChild(newImage);

  // Click event for thumbnail
  newImage.addEventListener('click', () => {
    displayedImg.setAttribute('src', file);
    displayedImg.setAttribute('alt', altText[file]);
  });
}

// Button click event for darken/lighten
btn.addEventListener('click', () => {
  if (btn.textContent === 'Darken') {
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    btn.textContent = 'Lighten';
  } else {
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
    btn.textContent = 'Darken';
  }
});
