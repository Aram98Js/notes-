

let notes = [
    {
  id: Date.now(),
  title: "Note title",
  content: "Some text...",
  createdAt: new Date(),
}
]
const note_grid = document.querySelector(".notes-grid")
const noteInput = document.querySelector("input");
const textArea = document.querySelector("textarea");
const button = document.querySelector("button");
let editingNoteId = null
button.addEventListener("click",()=>{
    if (editingNoteId!==null) {
        editFunc(editingNoteId,noteInput.value,textArea.value);
        noteInput.value = "";
        textArea.value = "";
          button.innerText = "Add Note"
        editingNoteId=null

    }else{
             saveDatas()
        addNote()
      
    }
});


function saveDatas(){
    localStorage.setItem("notes",JSON.stringify(notes))
}


function getDatas(){
    const data = localStorage.getItem("notes");
    if (data) {
        notes=JSON.parse(data)
    }
    renderNote()
}


function addNote(){
    if (!noteInput.value && !textArea.value) {
        return
    }
    let obj  = {
        id: Date.now(),
        title: noteInput.value,
        content: textArea.value,
        createdAt: new Date(),
    }
notes.push(obj);
noteInput.value = "";
textArea.value = "";

renderNote();
saveDatas()
}


function deleteFunc(id){
notes = notes.filter((note)=>note.id!==id);
     saveDatas()
renderNote()

}


function editFunc(id,title,content){
  notes.forEach((note)=>{
    if (note.id === id) {
        note.title = title;
        note.content = content;
    }
  })
  button.innerText = "Save"
         saveDatas()
  renderNote()

}



function renderNote(){
note_grid.innerHTML = "";
notes.forEach((note)=>{
const note_card = document.createElement("div");
note_card.className = "note-card"
const title_h3 = document.createElement("h3");
title_h3.innerText = note.title
const content_p = document.createElement("p")
content_p.innerText = note.content
const date_span = document.createElement("span")
date_span.innerText = note.createdAt
const buttonsGroup = document.createElement("div");
buttonsGroup.className = "card-buttons";
const deleteButton = document.createElement("button");
deleteButton.className = "delete"
deleteButton.innerText = "Delete"

deleteButton.addEventListener("click",()=>{
  deleteFunc(note.id);
 saveDatas()
  renderNote()

})



const editButton = document.createElement("button");
editButton.className = "edit"
editButton.innerText = "Edit"


editButton.addEventListener("click",()=>{
     editingNoteId = note.id
    noteInput.value = note.title;
    textArea.value = note.content;
   button.innerText = "Save"
 
})
buttonsGroup.append(deleteButton,editButton)
note_card.append(title_h3,content_p,date_span, buttonsGroup)
note_grid.appendChild(note_card)
})
}
getDatas()
renderNote()
 