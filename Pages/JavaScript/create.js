import { collection, addDoc } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";
import { db } from "../../config.js";
const createBtn = document.getElementById("createBtn");
const outputTr = document.getElementById("outputTr");
const addDocument = async () => {
    const dateinp = document.getElementById("dateInp")
    const nameInp = document.getElementById("nameInp")
    const fnameInp = document.getElementById("fnameInp")
    const emailInp = document.getElementById("emailInp")
    const hobbiesInp = document.getElementById("hobbiesInp")

    createBtn.innerText = "Creating....."
    try {
        const docRef = await addDoc(collection(db, "Cars"), {
            date: dateinp.value,
            name: nameInp.value,
            fName: fnameInp.value,
            email: emailInp.value,
            hobbies: hobbiesInp.value
        });

        outputTr.innerHTML += `
        <td>${dateinp.value}</td>
        <td>${nameInp.value}</td>
        <td>${fnameInp.value}</td>
        <td>${emailInp.value}</td>
        <td>${hobbiesInp.value}</td>
    `
    } catch (e) {
        console.error("Error adding Document:", e)

    } finally {
        createBtn.innerText = "Create Document"
        dateinp.value = ""
        nameInp.value = ""
        fnameInp.value = ""
        emailInp.value = ""
        hobbiesInp.value = ""


    }
}
createBtn.addEventListener("click", addDocument)