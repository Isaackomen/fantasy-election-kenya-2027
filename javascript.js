
// ==========================================
// FANTASY ELECTION KENYA 2027
// Election selection system
// ==========================================

// Official constitutional list of Kenya's 47 counties
const counties = [
    "Mombasa",
    "Kwale",
    "Kilifi",
    "Tana River",
    "Lamu",
    "Taita/Taveta",
    "Garissa",
    "Wajir",
    "Mandera",
    "Marsabit",
    "Isiolo",
    "Meru",
    "Tharaka-Nithi",
    "Embu",
    "Kitui",
    "Machakos",
    "Makueni",
    "Nyandarua",
    "Nyeri",
    "Kirinyaga",
    "Murang'a",
    "Kiambu",
    "Turkana",
    "West Pokot",
    "Samburu",
    "Trans Nzoia",
    "Uasin Gishu",
    "Elgeyo-Marakwet",
    "Nandi",
    "Baringo",
    "Laikipia",
    "Nakuru",
    "Narok",
    "Kajiado",
    "Kericho",
    "Bomet",
    "Kakamega",
    "Vihiga",
    "Bungoma",
    "Busia",
    "Siaya",
    "Kisumu",
    "Homa Bay",
    "Migori",
    "Kisii",
    "Nyamira",
    "Nairobi City"
];

document.addEventListener("DOMContentLoaded", function () {

    // Get the dropdown elements
    const officeSelect = document.getElementById("officeSelect");
    const countySelect = document.getElementById("countySelect");
    const constituencySelect = document.getElementById("constituencySelect");
    const wardSelect = document.getElementById("wardSelect");
    const selectionMessage = document.getElementById("selectionMessage");

    // Stop if the election selector is not on this page
    if (
        !officeSelect ||
        !countySelect ||
        !constituencySelect ||
        !wardSelect ||
        !selectionMessage
    ) {
        console.error("Election selector elements could not be found.");
        return;
    }

    // Get the containers around each dropdown
    const countyField = countySelect.closest(".selector-field");
    const constituencyField = constituencySelect.closest(".selector-field");
    const wardField = wardSelect.closest(".selector-field");

    // Hide all geographical fields initially
    countyField.hidden = true;
    constituencyField.hidden = true;
    wardField.hidden = true;

    // Populate the county dropdown
    function loadCounties() {

        countySelect.innerHTML =
            '<option value="">Choose a county</option>';

        counties.forEach(function (county) {

            const option = document.createElement("option");

            option.value = county;
            option.textContent = county;

            countySelect.appendChild(option);

        });
    }

    // Reset constituency dropdown
    function resetConstituency() {

        constituencySelect.innerHTML =
            '<option value="">Constituency data will be added next</option>';

        constituencySelect.disabled = true;

    }

    // Reset ward dropdown
    function resetWard() {

        wardSelect.innerHTML =
            '<option value="">Ward data will be added next</option>';

        wardSelect.disabled = true;

    }

    // Load the initial county list
    loadCounties();

    // Handle elective position selection
    officeSelect.addEventListener("change", function () {

        const selectedOffice = officeSelect.value;

        // Reset all geographical selections
        countySelect.value = "";
        countySelect.disabled = false;

        resetConstituency();
        resetWard();

        // Hide all geographical fields first
        countyField.hidden = true;
        constituencyField.hidden = true;
        wardField.hidden = true;

        if (!selectedOffice) {

            selectionMessage.textContent =
                "Start by selecting an elective position.";

            return;

        }

        // PRESIDENT
        if (selectedOffice === "president") {

            selectionMessage.textContent =
                "National presidential race selected. No county selection is required.";

            return;

        }

        // All other positions require a county
        countyField.hidden = false;

        // GOVERNOR
        if (selectedOffice === "governor") {

            selectionMessage.textContent =
                "Choose one of Kenya's 47 counties to view the governor race.";

        }

        // SENATOR
        else if (selectedOffice === "senator") {

            selectionMessage.textContent =
                "Choose a county to view its Senate race.";

        }

        // WOMAN REPRESENTATIVE
        else if (selectedOffice === "woman-rep") {

            selectionMessage.textContent =
                "Choose a county to view its Woman Representative race.";

        }

        // MEMBER OF PARLIAMENT
        else if (selectedOffice === "mp") {

            constituencyField.hidden = false;

            selectionMessage.textContent =
                "Choose a county first. Constituency options will be loaded from verified electoral-area data.";

        }

        // MEMBER OF COUNTY ASSEMBLY
        else if (selectedOffice === "mca") {

            wardField.hidden = false;

            selectionMessage.textContent =
                "Choose a county first. Ward options will be loaded from verified electoral-area data.";

        }

    });

    // Handle county selection
    countySelect.addEventListener("change", function () {

        const selectedOffice = officeSelect.value;
        const selectedCounty = countySelect.value;

        resetConstituency();
        resetWard();

        if (!selectedCounty) {

            selectionMessage.textContent =
                "Please choose a county to continue.";

            return;

        }

        if (
            selectedOffice === "governor" ||
            selectedOffice === "senator" ||
            selectedOffice === "woman-rep"
        ) {

            selectionMessage.textContent =
                selectedOffice === "governor"
                    ? "Governor race selected for " + selectedCounty + "."
                    : selectedOffice === "senator"
                    ? "Senate race selected for " + selectedCounty + "."
                    : "Woman Representative race selected for " + selectedCounty + ".";

        }

        else if (selectedOffice === "mp") {

            selectionMessage.textContent =
                selectedCounty + " selected. Verified constituency options will be added next.";

        }

        else if (selectedOffice === "mca") {

            selectionMessage.textContent =
                selectedCounty + " selected. Verified ward options will be added next.";

        }

    });

    console.log("Fantasy Election Kenya 2027 selector loaded successfully.");

});
