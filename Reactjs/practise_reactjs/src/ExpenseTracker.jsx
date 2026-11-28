import { Component } from "react";
import ExpenseTrackerTable from './ExpenseTrackerTable'
import ExpenseForm from "./ExpenseForm";
class ExpenseTracker extends Component {
    constructor() {
        super()
        this.state = {
            Expenses: [
                { ExpenseID: 1, ExpenseTitle: "Food", Category: "Groceries", Amount: 1500, PaymentMethod: "Cash", Date: 12 / 15 / 2023, Description: "desc" },
                { ExpenseID: 2, ExpenseTitle: "Travel", Category: "Petrol", Amount: 2000, PaymentMethod: "Card", Date: 12 / 15 / 2023, Description: "desc" },
                { ExpenseID: 3, ExpenseTitle: "Bills", Category: "Internet", Amount: 999, PaymentMethod: "UPI", Date: 12 / 15 / 2023, Description: "desc" },
                { ExpenseID: 8, ExpenseTitle: "Lunch", Category: "Dining", Amount: 500, PaymentMethod: "UPI", Date: 12 / 15 / 2023, Description: "desc" },
            ],
            newExpense: {
                ExpenseID: "",
                ExpenseTitle: "",
                Category: "",
                PaymentMethod: "",
                Date: "",
                Description: ""
            },
            Editindex: null
        }
    }
    handleDelete = (index) => {
        const newexpense = [...this.state.Expenses]
        newexpense.splice(index, 1)
        this.setState({ Expenses: newexpense })
    }
    handleinputchange = (e) => {
        const newExpense = { ...this.state.newExpense }
        newExpense[e.target.name] = e.target.value
        this.setState({ newExpense: newExpense })
    }
    handleedit = (Expense, index) => {
        this.setState({ newExpense: Expense, Editindex: index })
    }
    handleadd = () => {
        const newexpense = [...this.state.Expenses]
        newexpense.push(this.state.newExpense)
        this.setState({ Expenses: newexpense })
        this.handleclearform()
    }
    handleupdate = () => {
        const newexpense = [...this.state.Expenses]
        newexpense[this.state.Editindex] = this.state.newExpense
        this.setState({ Expenses: newexpense, Editindex: null })
        this.handleclearform()

    }
    handleclearform = () => {
        const newexpense = {
            ExpenseID: "",
            ExpenseTitle: "",
            Category: "",
            PaymentMethod: "",
            Date: "",
            Description: ""
        }
        this.setState({newExpense:newexpense})
    }
    render() {
        return <div>

            <ExpenseForm varnewExpense={this.state.newExpense} varhandlechange={this.handleinputchange} varhandleadd={this.handleadd} varhandleupdate={this.handleupdate} vareditindex={this.state.Editindex}/>
            <ExpenseTrackerTable varedit={this.handleedit} expensedata={this.state.Expenses} vardel={this.handleDelete} />
        </div>

    }
}
export default ExpenseTracker