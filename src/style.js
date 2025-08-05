const apiKey = "6a4caefb450b4f7dbd1fe1bd12c5f2a8";
const url = "https://newsapi.org/v2/everything?q=";

window.addEventListener('load', () => {
    fetchNews("Nepal")
});

async function fetchNews(query) {
    const res = await fetch(`${url}${query}&apiKey=${apiKey}`);
    const data = await res.json();
    bindData(data.articles);
    console.log(data);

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
        timeZone: "Asia/Jakarta",
    });

    newsSource.innerHTML = `${article.source.name} . ${date}`;
    cardClone.firstElementChild.addEventListener("click", () => {
        window.open(article.url, "_blank");
    });

}


const ipl = document.getElementById("ipl");

ipl.addEventListener("click", (e) => {
    e.preventDefault(); // Prevents page reload due to <a href="#">
    fetchNews(id);   // Fetch IPL-related news
});

