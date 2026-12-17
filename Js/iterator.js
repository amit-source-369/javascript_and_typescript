function makeIterator(start=0, end=Infinity, step=1) {
    let nextStart = start;
    let interation_count = 0;

    return {
        next() {
            let result;
            if (interation_count < end) {
                result = {value: nextStart, done: false}
                nextStart = nextStart + step;
                interation_count++;
                return result;
            }

            return {value: interation_count, done: true}
        }
    }
}

// const myIterator = makeIterator(1, 10, 2);
// let result = myIterator.next();
// // console.log(result);

// while (!result.done) {
//     console.log(result.value);
//     result = myIterator.next();
// }

function* makeIteratorNew(start, end) {
    for (let i = start; i <= end; i++) {
        yield i;
    }
}
const one = makeIteratorNew(1, 10)

for (const val of one) {
    console.log(val);
}
