
// Import Firebase application functionality
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"

// Import Firebase database functions
import {
    getDatabase,
    ref,
    onValue,
    remove,
    push
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js"

// Firebase database configuration
const firebaseConfig = {
    databaseURL: "https://leads-tracker-app-f539d-default-rtdb.asia-southeast1.firebasedatabase.app/"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Access the Realtime Database
const database = getDatabase(app)

// Reference the leads location inside the database
const referenceInDB = ref(database, "leads")

// Access HTML elements
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")

// Disable SAVE TAB for the Netlify website version
tabBtn.disabled = true
tabBtn.title = "Available in the Chrome extension version"

// Format and validate website URLs
function formatURL(value) {

    // Remove unnecessary spaces
    value = value.trim()

    // Reject empty input or input containing spaces
    if (!value || /\s/.test(value)) {
        return null
    }

    // Add HTTPS if no protocol has been provided
    if (!/^[a-z][a-z0-9+.-]*:/i.test(value)) {
        value = "https://" + value
    }

    try {

        // Convert the input into a URL object
        const url = new URL(value)

        // Prevent unsafe URL protocols
        if (url.protocol !== "https:" && url.protocol !== "http:") {
            return null
        }

        // Check whether the website has a domain name
        if (!url.hostname.includes(".")) {
            return null
        }

        // Return the formatted URL
        return url.href

    } catch {

        // Return null if the URL is invalid
        return null
    }
}

// Display saved leads on the webpage
function render(leads) {

    // Clear the existing list
    ulEl.innerHTML = ""

    // Loop through all the saved leads
    for (let i = 0; i < leads.length; i++) {

        // Format and validate the saved URL
        const url = formatURL(leads[i])

        // Skip invalid URLs
        if (!url) {
            continue
        }

        // Create a list element
        const li = document.createElement("li")

        // Create a link element
        const a = document.createElement("a")

        // Set the link destination
        a.href = url

        // Display the website address
        a.textContent = url

        // Open the website in a new tab
        a.target = "_blank"

        // Protect the original browser tab
        a.rel = "noopener noreferrer"

        // Add the link inside the list item
        li.appendChild(a)

        // Add the list item to the webpage
        ulEl.appendChild(li)
    }
}

// Listen for changes inside the Firebase database
onValue(referenceInDB, function(snapshot) {

    // Check whether the database contains data
    const snapshotDoesExist = snapshot.exists()

    if (snapshotDoesExist) {

        // Retrieve the stored data
        const snapshotValues = snapshot.val()

        // Convert the object values into an array
        const leads = Object.values(snapshotValues)

        // Display the saved leads
        render(leads)

    } else {

        // Clear the list if the database is empty
        ulEl.innerHTML = ""
    }

}, function(error) {

    // Display database errors in the console
    console.error("Database error:", error)
})

// Save a new lead
async function saveLead() {

    // Format the URL entered by the user
    const url = formatURL(inputEl.value)

    // Check whether the URL is valid
    if (!url) {
        alert("Please enter a valid website address.")
        return
    }

    try {

        // Save the URL to Firebase
        await push(referenceInDB, url)

        // Clear the input after successful saving
        inputEl.value = ""

    } catch (error) {

        // Handle errors while saving
        console.error("Error saving lead:", error)
        alert("Unable to save the link.")
    }
}

// Save the lead when SAVE INPUT is clicked
inputBtn.addEventListener("click", saveLead)

// Also save the lead when the Enter key is pressed
inputEl.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        saveLead()
    }
})

// Delete all leads when the button is double-clicked
deleteBtn.addEventListener("dblclick", async function() {

    // Ask for confirmation before deleting
    if (!confirm("Are you sure you want to delete all saved links?")) {
        return
    }

    try {

        // Remove all leads from Firebase
        await remove(referenceInDB)

    } catch (error) {

        // Handle errors while deleting
        console.error("Error deleting leads:", error)
        alert("Unable to delete the links.")
    }
})
