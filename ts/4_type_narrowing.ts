function getchai(kind:string | number) {
    if (typeof kind === 'string') {
        return `Making ${kind} Chai...`
    }
    return `Chai order: ${kind}`
}

function serveChai(msg?:string) {
    if (msg) {
        return `Serving ${msg}`
    }
    return `Serving default masala chai`
}

function orderChai(size:"small" | "medium" | "large" | number) {
    if (size === 'small') {
        return `Small cutting chai...`
    }
    if (size === 'medium' || size === 'large') {
        return `make extra chai...`
    }
    return `Chai order #${size}`
}

class KulhadChai{
    serve() {
        return `Serving Kulhad Chai...`
    }
}

class Cutting{
    serve() {
        return `Serving Cutting Chai...`
    }
}

function serve(chai:KulhadChai | Cutting) {
    if (chai instanceof KulhadChai) {
        return chai.serve();    
    }
}

type ChaiOrder = {
    type: string
    sugar: number
}

function isChaiOrder(obj:any):obj is ChaiOrder {
    return (
        typeof obj === "object" && 
        obj !== null && 
        typeof obj.type == "string" && 
        typeof obj.sugar === "number"
    )
}

function serveOrder(item:ChaiOrder | string) {
    if (isChaiOrder(item)) {
        return `Serving ${item.type} Chai with ${item.sugar}`
    }
    return `Serving custom chai: ${item}`
}

type MasalaChai = {type: "masala"; spicylevel: number};
type GingerChai = {type: "ginger"; amount: number};
type ElaichiChai = {type: "elaichi"; aroma: number};

type Chai = MasalaChai | GingerChai | ElaichiChai

function Makechai(order:Chai) {
    switch (order.type) {
        case "masala":
            return `Masala Chai`
            break;

        case "elaichi":
            return `Elaichi Chai`
            break;

        case "ginger":
            return `Ginger Chai`
            break;
    }
}

function brew(order:MasalaChai | GingerChai) {
    if ("spicylevel" in order) {
        //
    }
}

function isStringArray(arr:unknown): arr is string[]{
    //
}