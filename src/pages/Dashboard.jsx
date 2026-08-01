import { useState } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Balancecard from "../components/dashboard/Balancecard";
import ExpenseList from "../components/dashboard/ExpenseList";
import ExpenseItem from "../components/dashboard/ExpenseItem";
import ExpenseForm from "../components/dashboard/ExpenseForm";

function Dashboard() {

    const [expenses, setExpenses] = useState([
        {
            id: 1,
            title: "food",
            category: "Groceries",
            amount: 100
        },
        { id: 2, title: "Transport", category: "Travel", amount: 100 }
    ]);

    const [editingExpense, setEditingExpense] = useState(null);


    function editExpense(expense) {
        setEditingExpense(expense);
    }
    function deleteExpense(id) {
        setExpenses(
            expenses.filter((expense) => expense.id !== id)
        );

    }
    function addExpense(newExpense) {
        setExpenses([...expenses, newExpense]);
    }

    return (
        <>
            <div>
                <Navbar title="Expense Tracker" username="arya" />
                <Balancecard />
                <ExpenseForm onAddExpense={addExpense} />
                <ExpenseList
                    expenses={expenses}
                    onDeleteExpense={deleteExpense}
                    onEditExpense={editExpense} />
                <Footer />
            </div>
        </>
    )
}

export default Dashboard;