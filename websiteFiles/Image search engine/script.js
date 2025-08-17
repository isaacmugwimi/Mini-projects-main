var API_KEY = "51777287-d9787db0f6c85975859bc25d2";
const searchBox = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-button");
const showMoreBtn = document.querySelector("#show-more-btn");
const searchResults = document.querySelector("#serch-results");

let keyword = "";
let page = 1;
async function searchImages() {
  // Check if the search box is empty 
  if (page === 1) {
    searchResults.innerHTML = ""; // clear only when it's a new search
  }
  keyword = searchBox.value;
  const url = `https://pixabay.com/api/?key=${API_KEY}&q=${encodeURIComponent(
    keyword
  )}&per_page=21&page=${page}`;

  const response = await fetch(url);
  const data = await response.json();
  console.log(data);
  const hits = data.hits;
  hits.forEach((results) => {
    //display images using this function
    if (results.webformatURL) {
      const image = document.createElement("img");
      image.src = results.webformatURL;

      searchResults.append(image);
    }
  });


  //show button if there are more results
  if (data.totalHits > page * 21) {
    showMoreBtn.style.display = "block";
  } else {
    showMoreBtn.style.display = "none";
  }
}
searchBtn.addEventListener("click", () => {
  page = 1; // reset to page 1 for new search
  searchImages();
});

showMoreBtn.addEventListener("click", () => {
  page++; // move to next page
  searchImages();
});
