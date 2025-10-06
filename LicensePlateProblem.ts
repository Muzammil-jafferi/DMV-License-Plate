/**
 * You work for the DMV; you have a specific, sequential way of generating new license plate numbers:
 *
 * Each license plate number has 6 alphanumeric characters. The numbers always come before the letters.
 *
 * The first plate number is 000000, followed by 000001... 
 * When you arrive at 999999, the next entry would be 00000A, Followed by 00001A... 
 * When you arrive at 99999A, the next entry is 00000B, Followed by 00001B...
 * After following the pattern to 99999Z, the next in the sequence would be 0000AA...
 *
 * When 9999AA is reached, the next in the series would be 0000AB...0001AB
 * When 9999AB is reached, the next in the series would be 0000AC...0001AC
 * When 9999AZ is reached, the next in the series would be 0000BA...0001BA
 * When 9999ZZ is reached, the next in the series would be 000AAA...001AAA
 *
 * And so on untill the sequence completes with ZZZZZZ.
 *
 * So the pattern overview looks a bit like this:
 *
 * 000000
 * 000001
 * ...
 * 999999
 * 00000A
 * 00001A
 * ...
 * 99999A
 * 00000B
 * 00001B
 * ...
 * 99999Z
 * 0000AA
 * 0001AA
 * ...
 * 9999AA
 * 0000AB
 * 0001AB
 * ...
 * 9999AB
 * 0000AC
 * 0001AC
 * ...
 * 9999AZ
 * 0000BA
 * 0001BA
 * ...
 * 9999BZ
 * 0000CA
 * 0001CA
 * ...
 * 9999ZZ
 * 000AAA
 * 001AAA
 * ...
 * 999AAA
 * 000AAB
 * 001AAB
 * ...
 * 999AAZ
 * 000ABA
 * ...
 * ZZZZZZ
 *
 *
 * The goal is to write the most efficient function that can return the nth element in this sequence. 
 * */

function getNthLicensePlate(n:number) {
    if (!Number.isInteger(n) || n < 0) {
        return 'Error: Input must be a non-negative integer.';
    }

    const TOTAL_LENGTH = 6;
    const DIGIT_BASE = 10;
    const LETTER_BASE = 26;
    const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    let cumulativeCount = 0;
    let lettersCount = 0;
    let offsetWithinBlock = 0;

    for (lettersCount = 0; lettersCount <= TOTAL_LENGTH; lettersCount++) {
        const digitsCount = TOTAL_LENGTH - lettersCount;
        const blockSize = Math.pow(DIGIT_BASE, digitsCount) * Math.pow(LETTER_BASE, lettersCount);

        if (n < cumulativeCount + blockSize) {
            offsetWithinBlock = n - cumulativeCount;
            break;
        }

        cumulativeCount += blockSize;
    }

    if (lettersCount > TOTAL_LENGTH) {
        return 'Error: Index out of sequence bounds.';
    }

    const digitsCount = TOTAL_LENGTH - lettersCount;
    const totalDigitCombinations = digitsCount > 0 ? Math.pow(DIGIT_BASE, digitsCount) : 1;

    const digitIndex = digitsCount > 0 ? offsetWithinBlock % totalDigitCombinations : 0;
    const letterIndex = Math.floor(offsetWithinBlock / totalDigitCombinations);

    const digitPart = digitsCount > 0 ? digitIndex.toString().padStart(digitsCount, '0') : '';

    let letterPart = '';
    let temp = letterIndex;
    for (let i = 0; i < lettersCount; i++) {
        const remainder = temp % LETTER_BASE;
        letterPart = LETTERS[remainder] + letterPart;
        temp = Math.floor(temp / LETTER_BASE);
    }

    return digitPart + letterPart;
}
