// ! Month Array
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "Octobar",
  "Noverber",
  "December",
];

// ! Pulling elements from HTML to JavaScript.

const addBox = document.querySelector(".add-box");
const popupBox = document.querySelector(".popup-box");
const popup = document.querySelector(".popup");
const closeBtn = document.querySelector("header i");
const form = document.querySelector("form");
const wrapper = document.querySelector(".wrapper");
const popupTitle = document.querySelector("#popup-title");
const popupButton = document.querySelector("#form-btn");

// ! Variables that have global scope
let notes = JSON.parse(localStorage.getItem("notes")) || []; //? If localstorage has an element with the key "notes", convert it using json.parse and assign it to "notes", but if it doesn't exist, assign the "notes" array as an empty array.

let isUpdate = false; // Is it in update mode?
let updateId = null; // For the ID of the element to be updated

// Run the render function as soon as the page loads.
document.addEventListener("DOMContentLoaded", renderNotes(notes));

// * function that will activate the menu within the note
function showMenu(item) {
  // Access the scope element of the clicked ... element.

  // !The parentElement method is used to access the scope of an HTML element.
  const parentElement = item.parentElement;

  //Add show class to parentElement
  parentElement.classList.add("show");

  // Deactivate the menu that was activated by adding the "show class".

  document.addEventListener("click", (e) => {
    // If the clicked element is outside the scope and not included in the list, remove its show class.
    if (e.target.tagName != "I" || e.target != item) {
      parentElement.classList.remove("show");
    }
  });
}

// * Function to Delete Note Element
function deleteNote(item) {
  // Request user confirmation for deletion.
  const response = confirm("Are you sure you want to delete this note?");

  // If the deletion process has been confirmed
  if (response) {
    // Clicking the delete icon will access its container.
    const noteItem = item.closest(".note");

    //Access the data-id value within the accessed note item.
    const noteId = Number(noteItem.dataset.id);

    //Remove the note with a known id from the notes folder.
    notes = notes.filter((note) => note.id != noteId);

    // Update local storage according to the latest notes directory.
    localStorage.setItem("notes", JSON.stringify(notes));

    // Render the notes according to the final version of the notes array.
    renderNotes(notes);
  } else {
    console.log("Silme işlemi onaylanmadı");
  }
}

// * Note elemanını güncelleyecek fonksiyon
function editNote(item) {
  // Access the clicked note element.
  const note = item.closest(".note");

  // Access Note's id
  const noteId = parseInt(note.dataset.id);

  // Find the note with a known ID in the notes directory.
  const foundedNote = notes.find((note) => note.id == noteId);

  // To activate the popup, add 'show class' to both the popup and popupBox.
  popupBox.classList.add("show");
  popup.classList.add("show");

  // Prevent background elements from scrolling while the popup is active.
  document.body.style.overflow = "hidden";

  // Assign the values ​​of the note to the elements within the form.
  form[0].value = foundedNote.title;
  form[1].value = foundedNote.description;

  // Assign the necessary variables for update mode.
  ((isUpdate = true), (updateId = noteId));

  // Update the title and button content within the popup.
  popupTitle.textContent = "Update Note";
  popupButton.textContent = "Update";
}

// * Add an event listener to the wrapper element.
wrapper.addEventListener("click", (e) => {
  if (e.target.classList.contains("bx-dots-horizontal-rounded")) {
    showMenu(e.target);
  }

  // If the element with the delete-icon class is clicked
  else if (e.target.classList.contains("delete-icon")) {
    deleteNote(e.target);
  }

  // If the element with the edit-icon class is clicked
  else if (e.target.classList.contains("edit-icon")) {
    editNote(e.target);
  }
});

// * To activate the popup, add an event viewer to the addBox element.
addBox.addEventListener("click", () => {
  //To activate the popup, add 'show class' to both the popup and popup-box.
  popupBox.classList.add("show");
  popup.classList.add("show");

  // Prevent background elements from scrolling when the popup is activated.
  document.body.style.overflow = "hidden";
});

//* To deactivate the popup, add an event viewer to the closeBtn element.
closeBtn.addEventListener("click", () => {
  // To disable the popup, remove the 'show class' from both the popup and popup-box.
  popupBox.classList.remove("show");
  popup.classList.remove("show");

  // Restores background scrolling when the popup is deactivated.
  document.body.style.overflow = "auto";

  form.reset();

  // Revert the popup to its original state.
  popupTitle.textContent = "New Note";
  popupButton.textContent = "Add";
  isUpdate = false;
  updateId = null;
});

// * Formun gönderilmesini izle
form.addEventListener("submit", (e) => {
  // The page refreshes by default when forms are submitted. To prevent this, the preventDefault() method within the event parameter is used.
  e.preventDefault();

  // Access the title and description elements within the form.

  const titleInput = e.target[0];
  const descriptionInput = e.target[1];

  // Access the values ​​of the titleInput and descriptionInput elements.

  const title = titleInput.value;
  const description = descriptionInput.value;

  // If there is no title and description, give the user a warning.
  if (!title || !description) {
    alert("Title ve description değerleri boş bırakılamaz.");
    return;
  }

  // Access the current date data when the note was sent.
  const date = new Date();

  const day = date.getDate();
  const month = date.getMonth();
  const updateMonth = months[month];
  const year = date.getFullYear();
  const id = date.getTime();

  // ! Is the popup in update mode or standby mode?

  if (isUpdate) {
    // Find the position of the element to be updated within the Notes array.
    const updateIndex = notes.findIndex((note) => note.id == updateId);

    // Update the element at the current index within the notes array.
    notes[updateIndex] = {
      title,
      description,
      date: `${updateMonth} ${day}, ${year}`,
      id,
    };

    // Revert the popup to its original state.
    popupTitle.textContent = "New Note";
    popupButton.textContent = "Add";
    isUpdate = false;
    updateId = null;
  } else {
    // Using the values ​​accessed within the popup and the values ​​obtained from the date object, an object will be created for the note element to be added.
    let noteItem = {
      title,
      description,
      date: `${updateMonth} ${day}, ${year}`,
      id,
    };

    // Added to the 'noteItem' array created when the form is submitted.
    notes.push(noteItem);
  }

  // Register with LocalStorage
  localStorage.setItem("notes", JSON.stringify(notes));

  // Clear Form
  form.reset();

  // To disable the popup, remove the 'show class' from both the popup and popup-box.
  popupBox.classList.remove("show");
  popup.classList.remove("show");

  //Restores background scrolling when the popup is deactivated.
  document.body.style.overflow = "auto";

  // To render notes, run the `render note` function.
  renderNotes(notes);
});

// A function that will render the notes to the interface.
function renderNotes(notes) {
  // What will this function do?
  //  It should render an interface element for each note element in the note array.

  // ! The `renderNotes` function re-renders the previously added notes each time it runs. To fix this, reset the previously created `noteHTML` files every time the `renderNotes` function runs.

  document.querySelectorAll(".note").forEach((noteItem) => noteItem.remove());

  // ! The `revome` method is used to remove an interface element from the screen.This method is used by `remove()` after the element you want to remove.

  notes.forEach((note) => {
    // Create a note HTML for each element in the notes array.
    let noteHtml = `    <div class="note" data-id=${note.id}>

        <div class="details">
          <h2>${note.title}</h2>
          <p>${note.description}</p>
        </div>
        
        <div class="bottom">
         
          <p>${note.date}</p>

          
          <div class="settings">
          
            <i class="bx bx-dots-horizontal-rounded"></i>


            <ul class="menu">
              <li class="edit-icon">
                <i class="bx bx-edit"></i>
                Edit
              </li>
              <li class="delete-icon">
                <i class="bx bx-trash"></i>
                Delete
              </li>
            </ul>
          </div>
        </div>
      </div>`;

    // Add the generated HTML element to the interface.
    addBox.insertAdjacentHTML("afterend", noteHtml);
  });
}
