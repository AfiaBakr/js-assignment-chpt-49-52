//-------------------------Chapter 49 to 52-------------------------//

//---------------------------Question 01---------------------------//

// document.getElementById("signupForm").addEventListener("submit", function(event) {
//     event.preventDefault(); // prevent page reload
  
//     // Get form values
//     var name = document.getElementById("name").value;
//     var email = document.getElementById("email").value;
//     var password = document.getElementById("password").value;
//     var gender = document.getElementById("gender").value;
  
//     // Display data
//     var displayDiv = document.getElementById("displayData");
//     displayDiv.style.display = "block";
//     displayDiv.innerHTML = `
//       <h3>Signup Details</h3>
//       <p><strong>Name:</strong> ${name}</p>
//       <p><strong>Email:</strong> ${email}</p>
//       <p><strong>Password:</strong> ${"*".repeat(password.length)}</p>
//       <p><strong>Gender:</strong> ${gender}</p>
//     `;
  
//     // Optional: clear form
//     document.getElementById("signupForm").reset();
//   });
  

//-------------------------------End-------------------------------//

//---------------------------Question 02---------------------------//

// Select all toggle buttons
// var buttons = document.querySelectorAll(".toggle-btn");

// buttons.forEach(button => {
//   button.addEventListener("click", () => {
//     var item = button.parentElement; // get the parent item
//     var fullText = item.querySelector(".full-text");

//     // Toggle visibility
//     if (fullText.style.display === "block") {
//       fullText.style.display = "none";
//       button.textContent = "See more";
//     } else {
//       fullText.style.display = "block";
//       button.textContent = "See less";
//     }
//   });
// });


//-------------------------------End-------------------------------//

//---------------------------Question 03---------------------------//

var studentForm = document.getElementById('studentForm');
    var studentTable = document.querySelector('#studentTable tbody');
    var editForm = document.getElementById('editForm');
    var updateForm = document.getElementById('updateForm');

    let editRow = null;

    // Add new student to the table
    studentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      var name = document.getElementById('name').value;
      var age = document.getElementById('age').value;
      var grade = document.getElementById('grade').value;

      var newRow = studentTable.insertRow();
      newRow.innerHTML = `
        <td>${name}</td>
        <td>${age}</td>
        <td>${grade}</td>
        <td>
          <button class="editBtn">Edit</button>
          <button class="deleteBtn">Delete</button>
        </td>
      `;

      studentForm.reset();
    });

    // Handle edit and delete button clicks
    studentTable.addEventListener('click', (e) => {
      if (e.target.classList.contains('deleteBtn')) {
        // Delete the entire row
        e.target.closest('tr').remove();
      } else if (e.target.classList.contains('editBtn')) {
        // Edit button clicked
        editRow = e.target.closest('tr');
        var cells = editRow.children;
        document.getElementById('editName').value = cells[0].textContent;
        document.getElementById('editAge').value = cells[1].textContent;
        document.getElementById('editGrade').value = cells[2].textContent;
        editForm.style.display = 'block';
      }
    });

    // Update the selected row
    updateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (editRow) {
        editRow.cells[0].textContent = document.getElementById('editName').value;
        editRow.cells[1].textContent = document.getElementById('editAge').value;
        editRow.cells[2].textContent = document.getElementById('editGrade').value;
        editForm.style.display = 'none';
        editRow = null;
      }
    });

    // Cancel edit
    document.getElementById('cancelEdit').addEventListener('click', () => {
      editForm.style.display = 'none';
      editRow = null;
    });

//-------------------------------End-------------------------------//