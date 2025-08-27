"use strict";

const quoteContainer = document.getElementById("quote - container");
const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const twitterBtn = document.getElementById("x-twitter");
const newQuoteBtn = document.getElementById("new-quote");
const loader = document.getElementById("loader");
const quoteTextCl = document.querySelector(".quote-text");

// template: get JSON() from api
const getJson = function (url, err = "Something went wrong") {
  return fetch(url).then((res) => {
    if (!res.ok) throw new Error(`${err} ${err.message}`);

    return res.json();
  });
};

// get quote from API
const generateQuote = async function () {
  try {
    const quoteJSON = await getJson(
      "https://jacintodesign.github.io/quotes-api/data/quotes.json"
    );

    // get random quote
    function newQuote() {
      const quote = quoteJSON[Math.floor(Math.random() * quoteJSON.length)];

      // show new quote
      quoteAuthor.textContent = `"${quote.author}"`;

      if (quote.text.length > 100) {
        quoteText.classList.add("long-quote");
        quoteTextCl.style.lineHeight = "1.2";
      } else {
        quoteText.classList.remove("long-quote");
      }
      quoteText.textContent = quote.text;
      return quote;
    }
    newQuote();
  } catch (err) {
    alert(`whoops, no quote ${err}`);
  }
};
generateQuote();

// Tweet Quete
const tweetQuete = function () {
  const twitterUrl = `https://twitter.com/intent/tweet?text=${quoteText.textContent} - ${quoteAuthor.textContent}`;
  window.open(twitterUrl, "_blank");
};

// event Listener
newQuoteBtn.addEventListener("click", generateQuote);
twitterBtn.addEventListener("click", tweetQuete);
