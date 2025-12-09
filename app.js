import { question } from "readline-sync"
import { showGameBoard, askAndPushPlace, checkWin, checkVacant } from "./utils/funcGame.js"

let gameBoard = [`_`, `_`, `_`, `_`, `_`, `_`, `_`, `_`, `_`]
const choiceSign = question(`enter start sign X/O: `)
let sign = (choiceSign === `X` || choiceSign === `O`) ? choiceSign : `X`
while (true) {
    showGameBoard(gameBoard);
    askAndPushPlace(gameBoard, sign);
    if (checkWin(gameBoard, sign)) {
        console.log(`The win ${sign}`);
        break;
    };
    if (checkVacant(gameBoard).length) {
        sign === `X` ? sign = `O` : sign = `X`;
    } else {
        console.log(`tie! `);
        break;
    };
};