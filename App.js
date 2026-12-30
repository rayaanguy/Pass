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
 
expenseList.addEventListener("click",(e) => {
                 if
                   (e.target.class.list.contains("Delete-btn"))
                 {
                   const id = parseInt(e.target.dataset.id);
                   expenses = expenses.filter (expense => expense.id !==id ) ;
                      displayExpenses(expenses);
                   updateTotalAmount();
                    
                 }
  if 
    (e.target.classList.contains("edit-btn")) {
      const id = parseInt(e.target.dataset.id);
      const expense = expenses.find(expense => expense.id ===id) ;
      document.getElementById("expense-name").value = expense.name;
      document.getElementById("expense-Amount").value = expense.Amount;
      document.getElementById("expense-category").value = expense.category;
      document.getElementById("expense-date").value = expense.date;
          expenses = expenses.filter(expense => expense.id !== id ) ;
      displayExpenses(expenses);
    }
      
});
    filterCategory.addEventListener("change"),(e)=> {
      const category = e.target.value;
      if (category === "All"){
        displayExpenses(expenses);
      } else {
        const filteredexpenses = expenses.filter(expense => expense.category === category) ;
        displayExpenses(filteredexpenses);
      }
      
      });
   function displayExpenses(expenses){
     expenseList.inner.HTML = "";
     expenses.forEach(expense => {
       const row = document.createElement("tr");
       row.innerHTML = `<td>${expense.name} </td> 
       <td>$${expense.amount.toFixed(2)} </td>
       <td>${expense.category}</td>
       <td>${expense.date}</td>
       <td>
       <button class="edit-btn" data-id= "${expense.id}">Edit</button>
       <button class ="delete-btn" data-id="${expense.id}">"delete-btn" data-id="${expense.id}">
       Delete</button> </td>
       `;
       expwnseList.appendChild(row);
     });
   }
   function updateTotalAmount(){
     const total = expenses.reduce((sum,expense)) => sum + expense.amount ,0);
     totalAmount.textContent = total.toFiced(2);
   }
    
     })
   }
      }
    }
    }
}
 }
                              