function getComputerChoice(){
const gameTerms = ["rock","paper","scissors"];
    const a =  Math.floor(Math.random()*(gameTerms.length));
    return gameTerms[a];

}
const prompt = require("prompt-sync")();

const userInput = prompt("enter a text: ");
console.log("You entered:", userInput);

