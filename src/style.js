const apiKey = "6a4caefb450b4f7dbd1fe1bd12c5f2a8";
const url = "https://newsapi.org/v2/everything?q=";

window.addEventListener('load', () => {
    fetchNews("Nepal")
});

const logo = document.querySelector(".logo");
logo.addEventListener("click", (e) => {
  e.preventDefault();
  location.reload();
});


async function fetchNews(query) {
    const res = await fetch(`${url}${query}&apiKey=${apiKey}`);
    const data = await res.json();
    bindData(data.articles);
}

function bindData(articles) {
    const cardsContainer = document.getElementById("cardContainer");
    const templatesNewsCard = document.getElementById("templateNewsCard");

    cardsContainer.innerHTML = "";

    articles.forEach((article) => {
        if (!article.urlToImage) {
            return;
        }

        const cardClone = templatesNewsCard.content.cloneNode(true);
        fillDataCard(cardClone, article);
        cardsContainer.appendChild(cardClone);
    });
}

function fillDataCard(cardClone, article) {
    const newsImage = cardClone.querySelector("#newsImage");
    const newsTitle = cardClone.querySelector("#newsTitle");
    const newsSource = cardClone.querySelector("#newsSource");
    const newsDescription = cardClone.querySelector("#newsDescription");

    newsImage.src = article.urlToImage;
    newsTitle.innerHTML = article.title;
    newsDescription.innerHTML = article.description;

    const date = new Date(article.publishedAt).toLocaleString("en-US", {
        timeZone: "Asia/Kathmandu",
    });

    newsSource.innerHTML = `${article.source.name} . ${date}`;
    cardClone.firstElementChild.addEventListener("click", () => {
        window.open(article.url, "_blank");
    });

}


let curSelectedNav = null;
const categoryLinks = document.querySelectorAll(".category-link");

categoryLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault(); // Prevent default anchor behavior
    const query = link.getAttribute("data-query");
    fetchNews(query);

    // Remove style from previous selection
    if (curSelectedNav) {
      curSelectedNav.classList.toggle("text-[var(--accent-color)]");
    }

    // Add style to current clicked nav
    curSelectedNav = link;
    curSelectedNav.classList.toggle("text-[var(--accent-color)]");
    searchText.value= "";
  });
});



const searchButton = document.getElementById("searchButton");
const searchText = document.getElementById("searchText");

searchButton.addEventListener("click", () => {
    const query = searchText.value;
    if (!query) {
        return;
    }
    fetchNews(query);
    curSelectedNav?.classList.toggle("text-[var(--accent-color)]");
    curSelectedNav = null;
});