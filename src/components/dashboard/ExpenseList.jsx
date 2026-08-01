import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, onDeleteExpense, onEditExpense }) {

  return (
    <div>
      <h2>Recent Expenses</h2>
      {
        expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            id={expense.id}
            title={expense.title}
            amount={expense.amount}
            category={expense.category}
            onDeleteExpense={onDeleteExpense}
            onEditExpense={onEditExpense}
          />
        ))
      }
    </div>
  );
}

export default ExpenseList;