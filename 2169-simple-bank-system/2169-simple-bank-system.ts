class Bank {
    balance: number[]
    constructor(balance: number[]) {
        this.balance = balance
    }

    transfer(account1: number, account2: number, money: number): boolean {
        const fromAccountBalance = this.balance[account1 - 1]

        if (!this.accountIsValid(account1) || !this.accountIsValid(account2) || money > fromAccountBalance) return false

        this.balance[account1 - 1] -= money
        this.balance[account2 - 1] += money
        return true
    }

    deposit(account: number, money: number): boolean {
        if (!this.accountIsValid(account)) return false
        this.balance[account - 1] += money
        return true
    }

    withdraw(account: number, money: number): boolean {
        const accountBalance = this.balance[account - 1]
        if (!this.accountIsValid(account) || money > accountBalance) return false

        this.balance[account - 1] -= money
        return true
    }

    accountIsValid(account: number): boolean {
        if (account >= 1 && account <= this.balance.length) return true

        return false
    }
}

/**
 * Your Bank object will be instantiated and called as such:
 * var obj = new Bank(balance)
 * var param_1 = obj.transfer(account1,account2,money)
 * var param_2 = obj.deposit(account,money)
 * var param_3 = obj.withdraw(account,money)
 */


