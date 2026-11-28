import { Component } from "react";

class ExpenseTrackerTable extends Component {
    render() {
        
        return <div>
            <table border={1}>
                <thead>
                    <tr>
                        <th>ExpenseID</th>
                        <th>ExpenseTitle</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>PaymentMethod</th>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {this.props.expensedata.map((expense,index) => {
                        return <tr key={index}>
                            <td>{expense.ExpenseID}</td>
                            <td>{expense.ExpenseTitle}</td>
                            <td>{expense.Category}</td>
                            <td>{expense.Amount}</td>
                            <td>{expense.PaymentMethod}</td>
                            <td>{expense.Date}</td>
                            <td>{expense.Description}</td>
                            <td><button onClick={() => { this.props.varedit(expense,index) }}>Edit</button></td>
                            <td><button onClick={() => { this.props.vardel(index) }}>Delete</button></td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
    }
}
export default ExpenseTrackerTable 