import { useReducer, useState, type ChangeEvent, type FormEvent } from "react";
import transactionReducer from "./transactionReducer";
import TransactionList from "./TransactionList/TransactionList";
import "../Transactions/TransactionList/TransactionList.css";

const TransactionMain = () => {
  const [amount, setAmount] = useState(100);
  const [description, setDescription] = useState("");
  const [state, dispatch] = useReducer(transactionReducer, {
    expenses: [],
    balance: [],
    currentBalance: 0,
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!description && !amount) {
      return;
    } else {
      dispatch({
        type: "ADD_EXPENSE",
        payload: {
          id: crypto.randomUUID(),
          description: description,
          amount: amount,
          isIncome: amount > 0,
        },
      });

      // console.log(state.balance);

      dispatch({
        type: "ADD_BALANCE",
        payload: state.balance,
      });
    }

    setDescription("");
    // setAmount(100);
  };

  // Calculate the total expenses
  const expensesCalc = state.balance.reduce((acc, amountValue) => {
    if (amountValue < 0) {
      return (acc -= amountValue);
    }
    return acc;
  }, 0);

  // Calculate the income
  const incomeCalc = state.balance.reduce((acc, amountValue) => {
    if (amountValue > 0) {
      return (acc += amountValue);
    }
    return acc;
  }, 0);

  return (
    <section className="transactions">
      <h1 className="transactions__title">Expense Tracker</h1>
      <div className="transactions__main">
        <p>Current Balance : Rs.{state.currentBalance}</p>
        <div className="transactions__separate">
          <br />
          <p>Income: Rs.{incomeCalc}</p>
          <p>
            Expenses: Rs.{expensesCalc}form__description"
            <label
              htmlFor="transaction-form__description--value"
              className="transaction-form__description--label"
            >
              Expense Description:
            </label>
            {/* {dispatch({type:'EXPENSE',payload:sta})} */}
          </p>
        </div>

        {/* Form to add the expenses/income */}

        <form className="transaction-form" onSubmit={handleSubmit}>
          <div className="transaction-form__description">
            <label
              htmlFor="transaction-form__description--value"
              className="transaction-form__description--label"
            >
              Expense Description:
            </label>
            <input
              type="text"
              name="ransaction-form__description--value"
              id="ransaction-form__description--value"
              className="transaction-form__description--value"
              value={description}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setDescription(event.target.value)
              }
              placeholder="Enter Description..."
            />
          </div>
          <div className="transaction-form__amount">
            <label
              htmlFor="transaction-form__amount--value"
              className="transaction-form__amount--label"
            >
              Add Amount (negative - expense, positive - income):
            </label>
            <input
              type="number"
              name="ransaction-form__amount--value"
              id="ransaction-form__amount--value"
              className="transaction-form__amount--value"
              value={amount}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setAmount(Number(event.target.value))
              }
              placeholder="Enter Amount..."
            />
          </div>
          <button type="submit">Add</button>
        </form>
        {/* End of Form to add the expenses/income */}

        {/* Transactions History */}

        <ul className="transactions__history">
          {state.expenses.map((expense) => {
            return <TransactionList key={expense.id} expense={expense} />;
          })}
        </ul>
        {/* End of Transactions History */}
      </div>
    </section>
  );
};

export default TransactionMain;
