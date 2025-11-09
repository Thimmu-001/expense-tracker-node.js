📘 Expense Tracker CLI


https://roadmap.sh/projects/expense-tracker

## the project url 


A simple Node.js command-line application to manage personal expenses.
Supports adding, listing, deleting, and summarizing expenses (including monthly totals).
Data is persisted using a local data.json file.

✅ Features

✔ Add expenses
✔ List all expenses
✔ Delete an expense by ID
✔ Show total expenses
✔ Show total expenses for a given month
✔ Stores data in JSON file
✔ Supports CLI flags and positional arguments

📂 Project Structure
.
├── project.js
└── data.json


data.json is automatically created when you add the first expense.

📦 Requirements

Node.js (v14+ recommended)

🚀 Usage

Run the app using:

node project.js <command> [options]

✅ Commands
➕ Add Expense
Using flags
node project.js add --description "Lunch" --amount 20

Positional (also supported)
node project.js add Lunch 20

📄 List All Expenses
node project.js list


✅ Output example:

id   date        description   amount
1    2025-11-09  Lunch         $20
2    2025-11-09  Dinner        $10

📊 Show Total Summary
node project.js summary

✅ Output:
the total amount that you spend is 50


🗑 Delete Expense
By ID flag
node project.js delete --id 2
or 
node project.js delete 2


✅ Deletes the item with ID=2


📅 Monthly Summary
Show expenses for a given month
(Month number: 1–12)

node project.js summary --month 11
the total expensive of the month 11 is 60

📝 Data Format (data.json)
Example:

[
  {
    "description": "Lunch",
    "amount": 20,
    "id": 1,
    "date": "2025-11-09"
  },
  {
    "description": "Dinner",
    "amount": 10,
    "id": 2,
    "date": "2025-11-09"
  }
]

⚙️ Internal Logic Summary
Command	Action
add	Adds expense with auto-increment ID
list	Prints a formatted table
summary	Shows total expense
summary --month <m>	Shows sum for a month
delete --id X	Deletes expense by ID
🚧 Notes

✅ date is automatically stored as YYYY-MM-DD
✅ amount is always stored as Number
✅ Uses JSON.stringify(..., null, 2) for readable formatting


👨‍💻 Author
Built by THIMMU B S