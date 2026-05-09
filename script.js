const steps = document.querySelectorAll(".form-step");
const stepIndicators = document.querySelectorAll(".step");

const progressBar = document.getElementById("progressBar");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const summaryBox = document.getElementById("summaryBox");
const successMessage = document.getElementById("successMessage");

let currentStep = 0;

// SHOW STEP

function showStep(step) {

    steps.forEach((item, index) => {

        item.classList.toggle(
            "active",
            index === step
        );

        stepIndicators[index].classList.toggle(
            "active",
            index <= step
        );

    });

    progressBar.style.width =
        `${(step / (steps.length - 1)) * 100}%`;

    prevBtn.style.display =
        step === 0 ? "none" : "inline-block";

    if (step === steps.length - 1) {

        nextBtn.textContent = "Submit";

        generateSummary();

    } else {

        nextBtn.textContent = "Next";

    }

}

showStep(currentStep);

// VALIDATION

function validateStep() {

    const currentInputs =
        steps[currentStep].querySelectorAll("input");

    let valid = true;

    currentInputs.forEach(input => {

        const error =
            input.nextElementSibling;

        error.textContent = "";

        if (input.value.trim() === "") {

            error.textContent =
                "This field is required";

            valid = false;

        }

    });

    return valid;

}

// NEXT BUTTON

nextBtn.addEventListener("click", () => {

    // LAST STEP SUBMIT

    if (currentStep === steps.length - 1) {

        successMessage.textContent =
            "✅ Registered Successfully! Redirecting...";

        setTimeout(() => {

            // RESET FORM

            document.getElementById("multiStepForm").reset();

            currentStep = 0;

            successMessage.textContent = "";

            showStep(currentStep);

        }, 2500);

        return;
    }

    // VALIDATE BEFORE MOVING

    if (!validateStep()) return;

    currentStep++;

    showStep(currentStep);

});

// PREVIOUS BUTTON

prevBtn.addEventListener("click", () => {

    if (currentStep > 0) {

        currentStep--;

        showStep(currentStep);

    }

});

// GENERATE SUMMARY

function generateSummary() {

    summaryBox.innerHTML = `
        <p><strong>Full Name:</strong> ${document.getElementById("fullName").value}</p>

        <p><strong>Email:</strong> ${document.getElementById("email").value}</p>

        <p><strong>Username:</strong> ${document.getElementById("username").value}</p>

        <p><strong>Phone:</strong> ${document.getElementById("phone").value}</p>

        <p><strong>City:</strong> ${document.getElementById("city").value}</p>
    `;

}