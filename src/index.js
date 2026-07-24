// script.js

// A. Create a function that checks the gender of the user
function checkGender() {
    // B. In that function, prompt a user for their gender: Male or Female
    let gender = prompt("Enter your gender (Male or Female):");

    if (gender) {
        // Clean up input by removing extra spaces and converting to lowercase
        gender = gender.trim().toLowerCase();
        
        // C. If the user is a female, alert this to the screen
        if (gender === "female") {
            alert("You are a girl!👧🏽");
        } 
        // D. If the user is a male, alert this to the screen
        else if (gender === "male") {
            alert("You are a boy! 👦🏽");
        } 
        else {
            alert("Please enter a valid option: Male or Female.");
        }
    }
}