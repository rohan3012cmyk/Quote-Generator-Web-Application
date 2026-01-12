const quotes = [
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
    { text: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
    { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" }
];

function generateQuote() {
    const quoteText = document.getElementById("quote");
    const quoteAuthor = document.getElementById("author");

    quoteText.style.opacity = 0;

    setTimeout(() => {
        const random = Math.floor(Math.random() * quotes.length);
        quoteText.innerText = quotes[random].text;
        quoteAuthor.innerText = "— " + quotes[random].author;
        quoteText.style.opacity = 1;
    }, 500);
}

function copyQuote() {
    navigator.clipboard.writeText(document.getElementById("quote").innerText);
    alert("Quote copied!");
}

/* Dark / Light Mode */
function toggleMode() {
    document.body.classList.toggle("dark");
    const mode = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", mode);
}

/* Load saved mode */
window.onload = () => {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
};
