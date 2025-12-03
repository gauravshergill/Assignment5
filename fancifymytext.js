// Test JS loaded
function makeBigger() {
    alert("Hello, world!");
    document.getElementById("textArea").style.fontSize = "24pt";
}

function fancyChange() {
    let fancy = document.getElementById("fancy");
    let text = document.getElementById("textArea");

    if (fancy.checked) {
        alert("FancyShmancy activated!");
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
    } else {
        text.style.fontWeight = "normal";
        text.style.color = "black";
        text.style.textDecoration = "none";
    }
}

function moo() {
    let textArea = document.getElementById("textArea");
    let text = textArea.value.toUpperCase();

    // Add "-Moo" to last word of each sentence
    let sentences = text.split(".");
    for (let i = 0; i < sentences.length - 1; i++) {
        let words = sentences[i].trim().split(" ");
        words[words.length - 1] += "-MOO";
        sentences[i] = words.join(" ");
    }

    textArea.value = sentences.join(". ");
}
