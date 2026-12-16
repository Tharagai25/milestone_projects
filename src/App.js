import React, { useState } from "react";
<<<<<<< HEAD
import Customers from "./components/customer";
import Products from "./components/product";
import Orders from "./components/order";
import "./App.css";

function App() {
    const [activePage, setActivePage] = useState("customers");

    return (
        <div className="app">
            <h1>E-Commerce Management System</h1>

            <nav className="navbar">
                <button
                    className={activePage === "customers" ? "active" : ""}
                    onClick={() => setActivePage("customers")}
                >
                    Customers
                </button>

                <button
                    className={activePage === "products" ? "active" : ""}
                    onClick={() => setActivePage("products")}
                >
                    Products
                </button>

                <button
                    className={activePage === "orders" ? "active" : ""}
                    onClick={() => setActivePage("orders")}
                >
                    Orders
                </button>
            </nav>

            <div className="content">
                {activePage === "customers" && <Customers />}
                {activePage === "products" && <Products />}
                {activePage === "orders" && <Orders />}
            </div>
        </div>
    );
=======
import Summary from "./components/Summary.js";
import ExpenseList from "./components/ExpenseList.js";
import AddExpense from "./components/AddExpense.js";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      title: "Groceries",
      amount: -50,
      date: "",
    },
    {
      id: 2,
      title: "Salary",
      amount: 2300,
      date: "",
    },
    {
      id: 3,
      title: "Phone",
      amount: -1000,
      date: "",
    },
  ]);

  // Add Transaction
  const addTransaction = (title, amount, type, date) => {
    const newTransaction = {
      id: Date.now(),
      title: title,
      amount:
        type === "income"
          ? Number(amount)
          : -Number(amount),
      date: date,
    };

    setTransactions((prevTransactions) => [
      ...prevTransactions,
      newTransaction,
    ]);
  };

  // Delete Transaction
  const handleDelete = (id) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter(
        (transaction) => transaction.id !== id
      )
    );
  };

  return (
    <div className="app">
      <div className="container">

        <h1>Expense Tracker</h1>

        {/* Balance, Income and Expense */}
        <Summary transactions={transactions} />

        {/* Transaction History */}
        <ExpenseList
          transactions={transactions}
          onDelete={handleDelete}
        />

        {/* Add Transaction Form */}
        <AddExpense onAdd={addTransaction} />

      </div>
    </div>
  );
>>>>>>> 65dd77e88fd5643b0948da2d52543388d1c1ffb3
}

export default App;