function reversefnc(input_string) {
    var single_words = input_string.split(" ");
    var reversed_words = [];

    for (var i = 0; i < single_words.length; i++) {
        var reversed_word = single_words[i].split("").reverse().join("");
        reversed_words.push(reversed_word);
    }

    return reversed_words.join(" "); // join words with spaces
}

// Test
console.log(reversefnc("BlackRock is cool")); // "kcoRkcalB si looc"
console.log(reversefnc("Hello world"));       // "olleH dlrow"
