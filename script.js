window.onload = function () {

  document.getElementById("imageInput").addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = function (e) {
        let preview = document.getElementById("preview");
        preview.src = e.target.result;
        preview.style.display = "block";
      };

      reader.readAsDataURL(file);
    }
  });

};
let editIndex = -1;


// 🎤 Voice Function
function startVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Use Chrome browser");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.continuous = true; // 🔥 important
  recognition.interimResults = false;

  recognition.onresult = function (event) {
    let text = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      text += event.results[i][0].transcript;
    }
    document.getElementById("note").value += " " + text;
  };

  recognition.onerror = function (event) {
    console.log(event.error);
  };

  recognition.start();
}

// 🖼️ Image Preview
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");

imageInput.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) {
    preview.style.display = "none";
    preview.src = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function (e) {
    preview.src = e.target.result;
    preview.style.display = "block";
  };

  reader.readAsDataURL(file);
});

// 💾 Save Note
function saveNote() {
  let text = document.getElementById("note").value;
  let imageInput = document.getElementById("imageInput");

  if (text.trim() === "") {
    alert("Write something!");
    return;
  }

  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  let date = new Date().toLocaleString();

  // 👉 IMAGE HANDLE PROPERLY
  if (imageInput.files[0]) {
    const reader = new FileReader();

    reader.onload = function (e) {
      let newNote = {
        text: text,
        date: date,
        image: e.target.result // 🔥 actual image store ho raha hai
      };

      notes.push(newNote);
      localStorage.setItem("notes", JSON.stringify(notes));

      resetForm();
      showNotes();
    };

    reader.readAsDataURL(imageInput.files[0]);

  } else {
    let newNote = {
      text: text,
      date: date,
      image: ""
    };

    notes.push(newNote);
    localStorage.setItem("notes", JSON.stringify(notes));

    resetForm();
    showNotes();
  }
}

// 🔥 Reset function
function resetForm() {
  document.getElementById("note").value = "";
  document.getElementById("imageInput").value = "";

  let preview = document.getElementById("preview");
  preview.src = "";
  preview.style.display = "none";
}

// 📦 Show Notes
function showNotes() {
  let notes = JSON.parse(localStorage.getItem("notes")) || "";
  let output = "";

  notes.forEach((note, index) => {
    output += `
      <div class="entry">
        <p>${note.text}</p>
        <small>${note.date}</small>
      ${note.image ? `<img src="${note.image}" onclick="openImage(this.src)" style="cursor:pointer;">` : ""}
        <div class="actions">
          <button onclick="editNote(${index})">Edit</button>
          <button onclick="deleteNote(${index})">Delete</button>
        </div>
      </div>
    `;
  });

  document.getElementById("entries").innerHTML = output;
}

// ❌ Delete
function deleteNote(index) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  showNotes();
}

// ✏ Edit
function editNote(index) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  document.getElementById("note").value = notes[index].text;
  editIndex = index;
}

// Load
showNotes();
// 🔍 Open Fullscreen
function openImage(src) {
  document.getElementById("imageModal").style.display = "flex";
  document.getElementById("modalImg").src = src;
}

// ❌ Close Fullscreen
document.getElementById("imageModal").addEventListener("click", function () {
  this.style.display = "none";
});