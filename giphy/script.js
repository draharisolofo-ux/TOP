const img = document.querySelector("img");
const btn = document.querySelector("button");

displayData();

function displayData() {
  fetch("https://api.giphy.com/v1/gifs/random?api_key=IP0PrAsP0j7hUApySR6Y3BbdulFPQALp&tag=cats&rating=g")
    .then(res => res.json())
    .then(res => {
      const original = res.data.images.original;
      img.src = original.url;
    });
}

btn.addEventListener("click", displayData);