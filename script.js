let button = document.getElementById("but");
let result1 = document.getElementById("result1");
let result2 = document.getElementById("result2");

let quotes = ["Be yourself; everyone else is already taken",
    "So many books, so little time", 
    "Be the change that you wish to see in the world",
    "We accept the love we think we deserve",
    "Without music, life would be a mistake",
    "Live as if you were to die tomorrow. Learn as if you were to live forever"];

let arr = ["― Oscar Wilde", 
    "― Frank Zappa",
    "― Mahatma Gandhi",
    "― Stephen Chbosky",
    "― Friedrich Nietzsche",
    "― Mahatma Gandhi"];

let lst;
button.onclick = function() {
    let index;
    do {
        index = parseInt(Math.random() * arr.length);
    }
    while(index == lst);

    result1.innerHTML = quotes[index];
    result2.innerHTML = arr[index];

    lst = index;
}