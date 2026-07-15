//alert('inside sudoku, check 1');

const arrayOfInputs = document.getElementsByTagName('input');
const displayChangingNumbers = function (posRow, posCol, num) {
  const arrayOfInputs = document.getElementsByTagName('input');
  arrayOfInputs[posCol + posRow*9].value = num;
}
const delay = 0.1;
const counterArray = [1];

// setTimeout(displayChangingNumbers, delay*counterArray[0], row, col, num);
// counterArray[0]++;

//FUTURE CHANGES:
/*
- print "solution is impossible" if impossible
- print "invalid sudoku" if starting sudoku is invalid (i.e. if there are duplicates in a row, column, or subsquare) 
- make visual so that the user can see the computer going through the possibilities
  - type the number that the computer is currently considering, into the position currently under consideration
  - a tile or square moves with current position to show which position the computer is currently looking at
  - subsquare, row, or column flashes red if the currently considered number is invalid
    - actually! a better approach would be to have the duplicate number flash red, and the current number flash... or also red
  - starting numbers are a different color from inserted numbers
  - tile flashes green whenever inserting a number
  - tile flashes red (or blue depending on if duplicate number flashes red; see above) whenever deleting a number
  - whole sudoku flashes green when completed
    - maybe throw confetti into the air?
  - maybe have some sort of visual representation of the call stack(s).
  - have a counter that looks at the number of numbers that have been considered?
  - show as a fraction of the total number of possibilities?
  - show the amount of time it takes for the sudokuSolver to complete solving the sudoku, 
  if it didn't slow down to show the user what was going on
*/


// const sudoku = 
//         [['.','.','.'  ,'.','.','.'   ,'.','.','.'],
//          ['.','.','.'  ,'.','.','.'   ,'.','.','.'],
//          ['.','.','.'  ,'.','.','.'   ,'.','.','.'],

//          ['.','.','.'  ,'.','.','.'   ,'.','.','.'],
//          ['.','.','.'  ,'.','.','.'   ,'.','.','.'],
//          ['.','.','.'  ,'.','.','.'   ,'.','.','.'],

//          ['.','.','.'  ,'.','.','.'   ,'.','.','.'],
//          ['.','.','.'  ,'.','.','.'   ,'.','.','.'],
//          ['.','.','.'  ,'.','.','.'   ,'.','.','.']]

const sudoku = 
        [['.','.','.'  ,  2,  6,'.'   ,  7,'.',  1],
         [  6,  8,'.'  ,'.',  7,'.'   ,'.',  9,'.'],
         [  1,  9,'.'  ,'.','.',  4   ,  5,'.','.'],

         [  8,  2,'.'  ,  1,'.','.'   ,'.',  4,'.'],
         ['.','.',  4  ,  6,'.',  2   ,  9,'.','.'],
         ['.',  5,'.'  ,'.','.',  3   ,'.',  2,  8],

         ['.','.',  9  ,  3,'.','.'   ,'.',  7,  4],
         ['.',  4,'.'  ,'.',  5,'.'   ,'.',  3,  6],
         [  7,'.',  3  ,'.',  1,  8   ,'.','.','.']];

let sudokuStart = [];

for (let i = 0; i < 9; i++) {
  sudokuStart[i]=[...sudoku[i]];
}

const printSudoku = function (sudoku) {
  for (row in sudoku) {
    let toPrint = "";
    for (col in sudoku[row]) {
      toPrint += sudoku[row][col];
      if (col == 2 || col == 5) {
        toPrint += '    ';
      }
      else {
        toPrint += ' ';
      }
    }
    if (row == 3 || row == 6) {
      //console.log();
    } 
    //console.log(toPrint)
  }
}

// printSudoku(sudoku);

// const squareHasNum = function (sudoku, posRow, posCol, num) {
//   let squareRowPos = Math.floor(posRow/3);
//   let squareColPos = Math.floor(posCol/3);
 
//   const numsInSquare = [];
//   for (let i = 0; i < 3; i++) {
//     numsInSquare.push(sudoku[squareRowPos+i].slice(squareColPos,squareColPos+3));
//   }
//   if (numsInSquare.includes(num)) {
//     return true;
//   }
// }

const numHasDuplicate = function (sudoku, posRow, posCol, num) {
// console.log(`${posRow}${posCol} entered:`);
  //check row
  if (sudoku[posRow].includes(num)) {
    // console.log(`${num} IS IN ROW, posRow(${posRow}), posCol(${posCol})`);
    return true;
  }
  //check column
  for (let i = 0; i < 9; i++) {
    if (sudoku[i][posCol] === num) {
      // console.log(`${num} IS IN COLUMN, posRow(${posRow}), posCol(${posCol})`);
      return true;
    }
  }
  //check square
  let squareRowPos = Math.floor(posRow/3);
  let squareColPos = Math.floor(posCol/3);
  // console.log(`Checking numsInSquare: posRow(${posRow}), posCol(${posCol})`);
  // console.log(`Checking numsInSquare: squareRowPos(${squareRowPos}), squareColPos(${squareColPos})`);

  const numsInSquare = [];
  for (let i = 0; i < 3; i++) {
    numsInSquare.push(...sudoku[squareRowPos*3+i].slice(squareColPos*3,squareColPos*3+3));
  }
  if (numsInSquare.includes(num)) {
    // console.log(`NUM IS IN SQUARE, posRow(${posRow}), posCol(${posCol})`);
    // console.log(numsInSquare);
    return true;
  }
  return false;
}

const done = [false];

const sudokuSolver = function (sudoku, posRow = 0, posCol = 0, num = 1) {

  if (done[0]) {
    // console.log('entered done/break if statement');
    return;
  }
  for (; num < 10; num++) {
    if (sudoku[posRow][posCol] === '.') {
      setTimeout(displayChangingNumbers, delay*counterArray[0], posRow, posCol, num);
      counterArray[0]++;
    }
    // printSudoku(sudoku);
    // console.log(`IN FOR LOOP: posRow: ${posRow}, posCol: ${posCol}, num: ${num}, done[0]: ${done[0]}`);
    //Base Cases (There are 2)

    //Out of bounds -- > I DON'T THINK I NEED THIS. I SHOULD GO DIRECTLY TO THE NEXT SQUARE INSTEAD OF GOING OUT OF BOUNDS FIRST. MEANING: posCol should never be >8.
    // if (posCol === 9) {
    //   sudokuSolver(sudoku,posRow + 1, posCol, 1);
    // }

    //1) Current location has a number
    //if so, go to next square
    if (sudoku[posRow][posCol] !== '.' && posCol === 8) {
      // console.log('entering sudokuSolver after checking if obstacle present, and posCol === 8');
      sudokuSolver(sudoku, posRow + 1, 0, 1);
      //if backtracked out of the above function, need to backtrack out of this function too, so we break
      if (done[0]) {
        // console.log('entered done/break if statement');
        break;
      }
      break;
    }
    if (sudoku[posRow][posCol] !== '.' && posCol !==8) {
      // console.log('entering sudokuSolver after checking if obstacle present');
      sudokuSolver(sudoku, posRow, posCol + 1, num);
      //if backtracked out of the above function, need to backtrack out of this function too, so we break
      if (done[0]) {
        // console.log('entered done/break if statement');
        break;
      }
      break;
    }

    //2) row, column, or sub square already includes num
    //if so, 'continue' loop so as to try next num
    if (numHasDuplicate(sudoku, posRow, posCol, num)) {
      continue;
    }

    // //1) Row has duplicate
    // if (sudoku[posRow].includes(num)) {
    //   continue;
    // }
    // //2) Col has duplicate
    // for (let i = 0; i < 9; i++) {
    //   if (sudoku[i][posCol] === num) {
    //   continue;
    //   }
    // }
    // //3) Square has duplicate
    // if (squareHasNum(sudoku, posRow, posCol, num)) {
    //   continue;
    // }

    //Recursive Cases
    //after all checks have passed, insert num into current position
    sudoku[posRow][posCol] = num;
    // printSudoku(sudoku);
    // console.log(`inserted ${num} at posRow(${posRow}) posCol(${posCol})`);
    //then check if done (i.e. reached end of sudoku)
    //If reached end of sudoku, and inserted a num, we have finished!
    if (posRow === 8  && posCol === 8) {
      // console.log('------changing done to true');
      done[0] = true;
      return;
    }
    //if not finished, move on to next square, and start from num = 1
    if (posCol === 8) {
      // console.log('entering sudokuSolver after confirming that posCol === 8');
      sudokuSolver(sudoku, posRow + 1, 0, 1);
    }
    else {
      // console.log('entering sudokuSolver after confirming that posCol !== 8');
      sudokuSolver(sudoku, posRow, posCol + 1, 1)
    }
    //if backtracked and done, break.
    if (done[0]) {
      // console.log('entered done/break if statement');
      break;
    }
    //if backtracked and not done, delete num from current position and try re-do iteration with num += 1
    sudoku[posRow][posCol] = '.';

    // console.log(`deleted at posRow(${posRow}) posCol(${posCol})`)
  }
  // console.log(`BOTTOM OF FUNCTION: posRow: ${posRow}, posCol: ${posCol}, num: ${num}, done[0]: ${done[0]}`);
  // console.log(`${posRow}${posCol} exited.`);
  if (!done[0] && arrayOfInputs[posCol + posRow*9].style.backgroundColor !== 'green') {
    setTimeout(displayChangingNumbers, delay*counterArray[0], posRow, posCol, '');
    counterArray[0]++;
  }
  return sudoku;
}

/*
Base Cases
- posCol is 9 and posRow is not 8 -> posCol = 0, posRow += 1
- num === 10 -> BACKTRACK, num = 1
- already has number -> posCol += 1
- num in row -> try again with num += 1
- num in col -> try again with num += 1
- num in square -> try again with num += 1

BACKTRACKING:
- use for loop
- use break (actually, I think RETURN is best) if BOTH posCol AND posRow is 9
--> i could use some sort of return true/false thing, or toggle the value in an array when i make it to col 9 and pos 9

Recursive Cases
- first sudoku[posRow][posCol] = num,
- then sudokuSolver(sudoku, posRow, posCol +1, 1)
*/

// sudokuSolver(sudoku);

//console.log('-------------------------')

// printSudoku(sudokuStart);

//console.log('-------------------------')

// printSudoku(sudoku);

let x = 'why hello';
//console.log('this is the new sudoku board:' + sudoku);


