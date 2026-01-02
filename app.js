const BtnCreate = document.getElementById("BtnCreate")
const BtnRead = document.getElementById("BtnRead")
const BtnUpdate = document.getElementById("BtnUpdate")
const BtnDelete = document.getElementById("BtnDelete")


BtnCreate.addEventListener("click", () => {
    window.open("./pages/create.html", "_blank");
})

BtnRead.addEventListener("click", () => {
  window.open("./pages/read.html", "_blank");
})
BtnUpdate.addEventListener("click", () => {
   window.open("./pages/update.html", "_blank");
})

BtnDelete.addEventListener("click", () => {
    window.open("./pages/delete.html", "_blank");
})              