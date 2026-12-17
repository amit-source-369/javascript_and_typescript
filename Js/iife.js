(function add(a, b){
    console.log(a + b);
})(2, 3)

const value = (()=>100)()
console.log(value)

const atm = function (initialBalance) {
    let balance = initialBalance;
    function withdraw(amt) {
        if (amt > balance) {
            return "Are you kidding!";
        } else {
            balance -= amt;
            return balance;
        }
    }
    return { withdraw };
};

const piyush = atm(1000);
console.log(piyush.withdraw(200));
