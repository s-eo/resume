type ToSum = string | number | Array<number>;
const sum: (a: ToSum, b: ToSum) => string = (a, b) => '' + a + b;


function simpleCurry(fn: (a: ToSum, b: ToSum) => ToSum) {
    return function (a: ToSum) {
        return function (b: ToSum): ToSum {
            return fn(a, b);
        }
    }
}

const curriedSum = simpleCurry(sum);
console.log(curriedSum(3)(4));

type UnknownFunction = <R>(this: unknown, ...args: unknown[]) => R;
type UnknownRecursion = <R>(this: unknown, ...args: unknown[]) => UnknownRecursion | R;

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
function curry<R>(fn: UnknownFunction): UnknownRecursion {
    return function inner<R>(this: unknown, ...args: unknown[]): UnknownRecursion | R {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        } else {
            return function (this: unknown, ...newArgs: unknown[]): UnknownRecursion | R {
                return inner.apply(this, args.concat(newArgs));
            }
        }
    }
}

const handySum: (this: never, ...newArgs: never[]) = curry(sum);
const test1 = handySum(3)(4);

console.log(test1);
console.log(handySum(3, 4));
