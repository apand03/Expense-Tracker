import type { Action, State } from "../../types/react-types";

function transactionReducer(state: State, action: Action) {
  const { type, payload } = action;
  switch (type) {
    case "ADD_EXPENSE":
      return {
        ...state,
        expenses: [payload, ...state.expenses],
        balance: [...state.balance, payload.amount],
      };

    case "ADD_BALANCE":
      return {
        ...state,
        currentBalance: state.balance.reduce(
          (acc, amountValue) => acc + amountValue,
          0
        ),
      };
    default:
      return state;
  }
}

export default transactionReducer;
