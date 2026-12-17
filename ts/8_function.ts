function makeChai(type:string, cups: number) {
    console.log(`Making ${cups} cups of ${type}`);
}

makeChai("Masala", 2)

function makeOrder(order: string): string {
    if (!order) {
        return null
    }
    return order
}

function logChai(): void {
    console.log("Chai is ready");
}
  
function orderChai(type?:string) {
    console.log("Nice");
}

function createChai(order:{
    type: string;
    sugar: number;
    size: "small" | "large"
}): number {
    return 4
}