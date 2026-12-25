
/* ========================================
   THE UNOFFICIAL SISTERHOOD ARCHIVE
   PAGE 1 — MAIN JAVASCRIPT
======================================== */


/* 1. GET HTML ELEMENTS */

const openSurpriseBtn = document.getElementById("open-surprise");

const birthdayModal = document.getElementById("birthday-modal");

const closeModalBtn = document.getElementById("close-modal");

const openEnvelopeBtn = document.getElementById("open-envelope");

const envelopeScreen = document.getElementById("envelope-screen");

const birthdayMessage = document.getElementById("birthday-message");

const letsGoBtn = document.getElementById("lets-go");


/* 2. OPEN BIRTHDAY MODAL */

openSurpriseBtn.addEventListener("click", () => {

    // Open the native HTML dialog
    birthdayModal.showModal();

});


/* 3. CLOSE BIRTHDAY MODAL */

closeModalBtn.addEventListener("click", () => {

    birthdayModal.close();

});


/* 4. CLOSE WHEN CLICKING OUTSIDE */

birthdayModal.addEventListener("click", (event) => {

    // Check whether the user clicked the backdrop
    if (event.target === birthdayModal) {

        birthdayModal.close();

    }

});


/* 5. OPEN THE ENVELOPE */

openEnvelopeBtn.addEventListener("click", () => {

    // Prevent the envelope from opening twice
    if (openEnvelopeBtn.classList.contains("is-open")) {
        return;
    }

    // Add opening animation
    openEnvelopeBtn.classList.add("is-open");

    // Update accessibility state
    openEnvelopeBtn.setAttribute("aria-expanded", "true");

    // Wait for the animation before revealing the message
    window.setTimeout(() => {

        envelopeScreen.hidden = true;

        birthdayMessage.hidden = false;

    }, 750);

});


/* 6. NAVIGATE TO MEMORIES PAGE */

letsGoBtn.addEventListener("click", () => {

    window.location.href = "memories.html";

});


/* 7. RESET POPUP AFTER CLOSING */

birthdayModal.addEventListener("close", () => {

    // Reset envelope animation
    openEnvelopeBtn.classList.remove("is-open");

    // Reset accessibility state
    openEnvelopeBtn.setAttribute("aria-expanded", "false");

    // Restore initial screen
    envelopeScreen.hidden = false;

    // Hide birthday message
    birthdayMessage.hidden = true;

});
