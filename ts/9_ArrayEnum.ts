const chaiFlavours: string[] = ["Masala", "Adrak"]
const chaiPrice: number[] = [10, 20]

const rating: Array<number> = [4.5, 5.6]

type Chai = {
    name: string;
    price: number;
}
const menu: Chai[] = [
    {name: "Masala", price: 15},
    {name: "Adrak", price: 25},
]


const cities: readonly string[] = ["Delhi", "jaipur"]
// cities.push("pune")

const table: number[][] = [
    [1, 2, 3],
    [4, 5, 6]
]

let chaiTupple: [string, number];
chaiTupple = ["Masala", 20]
// chaiTupple = [20, "Masala"]

let userInfo: [string, number, boolean?]
userInfo = ["Amit", 100]
userInfo = ["Amit", 100, true]

const location: readonly [number, number] = [28.66, 32.22]

const chaiItem: [name: string, price: number] = ["Masala", 25]

enum CupSize {
    Small,
    Medium,
    Large
}

const Size = CupSize.Large

enum Status {
    PENDING = 100,
    SERVED, // 101
    CANCELLED // 102
}

enum ChaiType {
    MASALA = "masala",
    GINGER = "ginger"
}

function makeChai(type:ChaiType) {
    console.log(`Making: ${type}`);
}

makeChai(ChaiType.GINGER)

enum RandomEnum {
    ID = 1,
    NAME = "Chai"
}

const enum Sugars {
    LOW = 1,
    MEDIUM = 2,
    HIGH = 3
}
const s = Sugars.HIGH 

let t: [string, number] = ["chai", 10]
t.push("extra")