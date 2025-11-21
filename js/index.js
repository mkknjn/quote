var newQuoteBtn = document.getElementById("newQuote");
var quoteTextEle = document.getElementById("quoteText");
var quoteAuthorEle = document.getElementById("quoteAuthor");

var arrQuotes = [
  {
    text: "“Be yourself; everyone else is already taken.”",
    author: "― Oscar Wilde",
  },
  {
    text: "“I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.”",
    author: "― Marilyn Monroe",
  },
  {
    text: "“So many books, so little time.”",
    author: "― Frank Zappa",
  },
  {
    text: "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
    author: "― Albert Einstein",
  },
  {
    text: "“A room without books is like a body without a soul.”",
    author: "― Marcus Tullius Cicero",
  },
];

var preIndex = -1;

newQuoteBtn.addEventListener("click", function () {
  var index = Math.trunc(Math.random() * arrQuotes.length); // 0 : 4

  if (preIndex == index) {
    console.log("index == prevIndex ", index, preIndex);
    index = (index + 1) % arrQuotes.length;
  }

  console.log("index showed ", index); // 4

  quoteTextEle.innerHTML = arrQuotes[index].text;
  quoteAuthorEle.innerHTML = arrQuotes[index].author;

  preIndex = index;
});
