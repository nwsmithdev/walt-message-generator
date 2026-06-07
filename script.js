
// Object containing three different arrays in which to store the starting, middle, and ending of each inspirational message. 
const quotes = {
    starters: [
        "Today is a good day to",
        "Your future self wants you to",
        "When things get difficult, remember to",
        "Success begins when you decide to",
    ],

    actions: [
        "keep going",
        "trust the process",
        "learn from your mistakes",
        "take one small step forward",
        "believe in your own growth"
    ],

    ending: [
        "because progress takes time.",
        "even when the results are not immediate.",
        "because every expert was once a beginner.",
        "and remember that consistency matters more than perfection.",
        "because small wins can lead to big changes."
    ]
};

// Function that returns a randomly selected quote based on three different array of options
const generateMessage = obj => {
    const startIndex = Math.floor(Math.random() * obj.starters.length);
    const middleIndex = Math.floor(Math.random() * obj.actions.length);
    const endIndex = Math.floor(Math.random() * obj.ending.length);

    const finalMessage = "(¯`·._.·(¯`·._.· " 
        + obj.starters[startIndex] + " " 
        + obj.actions[middleIndex] + ", "
        + obj.ending[endIndex] 
        + " ·._.·´¯)·._.·´¯)";

    return finalMessage;
}

console.log(generateMessage(quotes));
