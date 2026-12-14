


export function rangeSum(start, end) {
    let sum = 0;
    // Определяем, какое число меньше, чтобы цикл работал корректно в любом случае
    let min = Math.min(start, end);
    let max = Math.max(start, end);

    for (let i = min; i <= max; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }
    return sum;
}




export function iterationCount(a) {
    let count = 0;
    let current = a;
    
    while (current > 0.1) {
        current = current / 2;
        count++;
    }
    return count;
}




export function symbolsReplace(message) {
    let result = "";
    let i = 0;

    if (message.length === 0) return result;

    do {
        // Индексы 2, 5, 8 и т.д. (каждый третий символ, так как счет с нуля)
        if ((i + 1) % 3 === 0) {
            result += '_';
        } else {
            result += message[i];
        }
        i++;
    } while (i < message.length);

    return result;
}