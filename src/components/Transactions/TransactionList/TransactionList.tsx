import type { TExpense } from "../../../types/react-types";

const TransactionList = ({ expense }: { expense: TExpense }) => {
  return (
    <li className="expense">
      <span
        className={expense.isIncome ? "incomeValue" : "expenseValue"}
      ></span>
      <p className="expense__name">{expense.description}</p>
      <span className="expense__amount">{expense.amount}</span>
    </li>
  );
};

export default TransactionList;
