import { questionInt } from "readline-sync"

export function showGameBoard(arrBoard) {
    console.log(arrBoard[0], arrBoard[1], arrBoard[2]);
    console.log(arrBoard[3], arrBoard[4], arrBoard[5]);
    console.log(arrBoard[6], arrBoard[7], arrBoard[8]);
};
export function askAndPushPlace(arrBoard, sign) {
    let place = questionInt(`Choose free space for ${sign}: `);
    while (arrBoard[place - 1] != `_`) {
        place = questionInt(`The place is taken. Please select again: `);
    };
    arrBoard[place - 1] = sign
};
export function checkWin(arrBoard, sign) {
    const firstLine = arrBoard.slice(0, 3)
    const secondLine = arrBoard.slice(3, 6)
    const thirdLine = arrBoard.slice(6, 9)
    if (firstLine[0] === sign && firstLine[1] === sign && firstLine[2] === sign) {
        return true;
    } else if (secondLine[0] === sign && secondLine[1] === sign && secondLine[2] === sign) {
        return true;
    } else if (thirdLine[0] === sign && thirdLine[1] === sign && thirdLine[2] === sign) {
        return true;
    } else if (firstLine[0] === sign && secondLine[0] === sign && thirdLine[0] === sign) {
        return true;
    } else if (firstLine[1] === sign && secondLine[1] === sign && thirdLine[1] === sign) {
        return true;
    } else if (firstLine[2] === sign && secondLine[2] === sign && thirdLine[2] === sign) {
        return true;
    } else if (firstLine[0] === sign && secondLine[1] === sign && thirdLine[2] === sign) {
        return true;
    } else if (firstLine[2] === sign && secondLine[1] === sign && thirdLine[0] === sign) {
        return true;
    };
};
export function checkVacant(arrBoard){
    return arrBoard.filter(value => value == `_`);
};