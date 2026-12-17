class Chai {
    flavour: string;
    price: number

    // constructor(flavour: string, price: number){
    //     this.flavour = flavour
    //     this.price = price
    // }
    constructor(flavour: string, price: number){
        this.flavour = flavour
        this.price = price
        console.log(this);
    }
}

const masalaChai = new Chai("Ginger")
masalaChai.flavour = "Masala"

class Chai2 {

    public flavour: string = "Masala" 

    private secretIngredients = "Cardamom"

    reveal(){
        return this.secretIngredients
    }

}

class Shop {
    protected shopName = "Chai Corner"
}

class Branch extends Shop{
    getNAme() {
        return this.shopName
    }
}

const branch = new Branch().getNAme

const c = new Chai2().reveal

class Walet {
    #balance = 100

    getBalance(){
        return this.#balance
    }
}
const w = new Walet().getBalance

class Cup{
    readonly capacity: number = 250

    constructor(capacity: number) {
        this.capacity = capacity
    }
}

class ModerChai{
    private _sugar = 2
    
    get sugar() {
        return this._sugar
    }

    set sugar(value:number) {
        if (value > 5) throw new Error("Too Sweat");
        this._sugar = value
    }
}

const c = new ModerChai().sugar

class Ekchai {
    static shopName = "Chaicode Caffe"

    constructor(public flavour: string) {}
}
console.log(Ekchai.shopName);

abstract class Drink {
    abstract make(): void
}

class MyChai extends Drink{
    make(): void {
        console.log("Brewing Chai");
    }
}

class Heater{
    heat(){}
}

class ChaiMaker{
    constructor(private heater: Heater) {}

    make(){
        this.heater.heat
    }
}