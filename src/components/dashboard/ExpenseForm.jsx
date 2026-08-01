import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("")

    function handleAddSubmit() {


        if (!title || !amount || !category) {
            alert("Please Fill all")
            return;
        }

        const expense = {
            id: Date.now(),
            title,
            amount: Number(amount),
            category
        }
        onAddExpense(expense);

        setTitle("");
        setAmount("");
        setCategory("")
    }
    return (
        <>
            <div>
                <h2>Add Expense</h2>
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)} />
                <br></br>

                <input type="number" placeholder="Amount" value={amount} onChange={(event) => setAmount(event.target.value)} />


                <br></br>

                <input type="text" placeholder="Category" value={category} onChange={(event) => setCategory(event.target.value)} />

                <br></br>

                <button onClick={handleAddSubmit}>Add Expense</button>
            </div>
        </>
    )
}

export default ExpenseForm;