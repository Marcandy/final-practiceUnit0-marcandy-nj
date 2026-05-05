/* CareConnect Docs - Unit 0 Final Practice
   Onboarding and compliance examples for home health care.
   Run with: node app.js
*/


/* SKILL 1: VALUES, DATA TYPES, & OPERATIONS
   Goal: Track how many days a document has been pending review.
*/
let uploadDate = 10;
let currentDate = 14;

// Skill: subtraction operator to find the gap between dates
let daysPending = currentDate - uploadDate;
console.log("Days document has been pending review: " + daysPending);


/* SKILL 2: STRINGING CHARACTERS TOGETHER
   Goal: Build a Compliance Dashboard alert.
*/
let docType = "Background Check";
let caregiver = "Marc-Andy";

// Skill: template literal plus .length string property
let message = `ALERT: The ${docType} for ${caregiver} is ${docType.length} characters long in the database.`;
console.log(message);


/* SKILL 3: CONTROL STRUCTURES AND LOGIC
   Goal: Flag the dashboard if either the license or contract is missing.
*/
let isLicenseValid = true;
let hasSignedContract = false;

// Skill: if/else with logical OR (||) and NOT (!)
if (!isLicenseValid || !hasSignedContract) {
    console.log("Dashboard Status: NON-COMPLIANT. Please update documents.");
} else {
    console.log("Dashboard Status: ALL CLEAR.");
}


/* SKILL 4: BUILDING ARRAYS
   Goal: Create 3 signature slots for a doctor's intake form.
*/

// Skill: new Array() with .fill() to pre-size a list
let signatureSlots = new Array(3).fill("Awaiting Signature");
console.log("Current Intake Status:", signatureSlots);


/* SKILL 5: USING ARRAYS
   Goal: Read into a nested array and add an audit timestamp.
*/
let docHistory = [
    ["I-9 Form", "Pending"],
    ["CPR Card", "Verified"]
];

// Skill: bracket notation into a nested array
let activeDoc = docHistory[0][0];

// Skill: .push() appends a new element to a sub-array
docHistory[0].push("Timestamp: 2026-05-04");

console.log("Auditing Document:", activeDoc);
console.log("Updated Log Entry:", docHistory[0]);


/* SKILL 6: WORKING WITH LOOPS

   Pseudocode for Loop 1 (Audit Scanner):
   1. List the documents in the tracker.
   2. Use a for loop to walk through each file.
   3. Print a scan message for each one.
*/
let auditFiles = ["Medical_Physical.pdf", "Auto_Insurance.png", "SSN_Card.jpg"];

// Skill: for loop iterating through an array by index
for (let i = 0; i < auditFiles.length; i++) {
    console.log("Audit Scanner: Now reviewing " + auditFiles[i]);
}

/* Pseudocode for Loop 2 (Signature Queue):
   1. Make a queue of patients waiting on a doctor's signature.
   2. Loop while the queue still has items.
   3. Remove the front patient with .shift() once signed.
   4. Stop when the queue is empty.
*/
let signatureQueue = ["Patient A", "Patient B", "Patient C"];

// Skill: while loop processing a dynamic list
console.log("- Starting Signature Processing -");

// Loop runs while the queue has patients; .shift() shrinks it each pass until empty.
while (signatureQueue.length > 0) {
    let currentPatient = signatureQueue.shift(); // remove and return the first patient
    console.log(
        `Document Signed for: ${currentPatient}. Remaining in queue: ${signatureQueue.length}`
    );
}
console.log("All signatures processed for today.");