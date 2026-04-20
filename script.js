
function calculate() {

    // Get user input
    let radius = Number(document.getElementById("radius").value);

    let output = document.getElementById("output");

    // Input validation (Accessibility + usability)
    if (isNaN(radius)) {
        output.innerHTML = "⚠️ Please enter a valid number.";
        return;
    }

    // Prevent division by zero
    if (radius === 0) {
        output.innerHTML = "⚠️ Please fill in the field.";
        return;
    }

    // Calculations
    let PI = Math.PI;
    let diameter = 2 * radius;
    let circumference = 2 * PI * radius;
    let area = PI * Math.pow(radius, 2);


    // Output results
    let result = "Diameter: " + diameter + "<br>" +
    "Circumference: " + circumference.toFixed(2) + "<br>" +
    "Area: " + area.toFixed(2) + "<br>";

    //Final output
    output.innerHTML = result;
}