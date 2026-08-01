function ExpenseItem({ id, title, amount, category, onDeleteExpense, onEditExpense }) {
    return (
        <>
            <div >
                {/* 1. Title as a distinct heading */}
                <h3>Title: {title}</h3>

                {/* 2. Category and Amount on their own clearly labeled lines */}
                <p><strong>Category:</strong> {category}</p>
                <p><strong>Amount:</strong> ₹{amount}</p>
                <button onClick={() => onDeleteExpense(id)}>delete</button>
                <button onClick={() => onEditExpense({ id, title, amount, category })}>Edit</button>

            </div>
        </>
    );
}

export default ExpenseItem;