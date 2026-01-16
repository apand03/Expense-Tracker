export type TExpense = {
  id: string;
  description: string;
  amount: number;
  isIncome: boolean;
};

export type State = {
  expenses: TExpense[];
  balance: number[];
  currentBalance: number;
};

export type Action =
  | {
      type: "ADD_EXPENSE";
      payload: TExpense;
    }
  | {
      type: "ADD_BALANCE";
      payload: number[];
    }
  | {
      type: "DELETE_EXPENSE";
      payload: TExpense;
    }
  | {
      type: "EDIT_EXPENSE";
      payload: TExpense;
    };
