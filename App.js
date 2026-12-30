document.addEventListener("DOMContentLoaded",() => {
  const ExpenseForm = document.getElementById("Expense-Form");
  const ExpenseList= document.getElementById("Expense-List");
  const TotalAmount = document.getElementById("Total-Amount");
  const filterCategory= document.getElementById("filter-Category");
  }
  let Expenses = [];
 ExpenseForm.addEventListener("sumbit",(e)=>{
   e.preventDefault();

   const name = document.getElementById("Expense-name").value;
    const Amount = parseFloat(document.getElementById("Expense-Amount").value);
   const Category = document.getElementById("expense-Category").value;
   const date = document.getElementById("expense-date").value;

   const expense ={
     id: Date.now(),
     name,
     Amount,
     category,
     date
   };
   expenses.push(expense);
   displayExpenses(expenses);
   updateTotalAmount();
   
   expenseForm.reset();
 });
expenseList.addEventListener("click",(e) => {
                 if
                   (e.target.class.list.contains("Delete-btn"))
                 {
                   const id = parseInt(e.target.dsteset.id);
                    
                 }
}
 }
                              