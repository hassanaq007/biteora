
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("bulkEnquiryForm");
    const message = document.getElementById("formMessage");
    const submitButton = form.querySelector(".bulk-submit-btn");
    const dateInput = document.getElementById("eventDate");

    if (!form || !message || !submitButton) return;

    // Prevent selecting a past event date
    if (dateInput) {
        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localDate;
    }

    // Display feedback
    function showMessage(text, type) {
        message.textContent = text;
        message.className = `form-message ${type}`;
    }

    // Submit enquiry
    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        // Check required fields and HTML validation
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Check that the quantity is positive
        const quantity = document.getElementById("orderQuantity");

        if (quantity.value && Number(quantity.value) < 1) {
            quantity.setCustomValidity("Quantity must be at least 1.");
            quantity.reportValidity();
            quantity.setCustomValidity("");
            return;
        }

        // Clear previous messages
        message.textContent = "";
        message.className = "form-message";

        // Disable button while submitting
        submitButton.disabled = true;
        submitButton.textContent = "SENDING ENQUIRY...";

        try {

            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    Accept: "application/json"
                }
            });

            const result = await response.json();

            if (!response.ok || result.success === false ||
                result.success === "false") {
                throw new Error(result.message || "Submission failed.");
            }

            // Success
            form.reset();

            showMessage(
                "Thank you! Your enquiry has been submitted successfully. We'll get in touch with you soon!",
                "success"
            );

        } catch (error) {

            console.error("Enquiry submission error:", error);

            showMessage(
                "Sorry! We couldn't submit your enquiry. Please try again later or contact us directly.",
                "error"
            );

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "SEND MY ENQUIRY →";

        }

    });

});
