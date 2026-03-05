function calculateLife() {
    const LIFE_EXPECTANCY = 70;
    const age = parseFloat(document.getElementById("ageInput").value);
    const resultDiv = document.getElementById("result");

    if (isNaN(age) || age < 0) {
        resultDiv.innerHTML = "Please enter a valid age.";
        return;
    }

    const lifeInHours = (age / LIFE_EXPECTANCY) * 24;
    const hours = Math.floor(lifeInHours);
    const minutes = Math.floor((lifeInHours - hours) * 60);
    const remainingHours = 24 - lifeInHours;

    const formattedTime =
        hours.toString().padStart(2, '0') + ":" +
        minutes.toString().padStart(2, '0');

    resultDiv.innerHTML = `
        <div>Your time:</div>
        <div class="time">${formattedTime}</div>
        <div>Daylight Remaining: ${remainingHours.toFixed(2)} hours</div>
    `;
}   