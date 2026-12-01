function calculateMovement()
{
    var fps = parseInt(document.getElementById("fps").value);
    var speed = parseInt(document.getElementById("speed").value);
    var output = document.getElementById("output");

    if (!(fps >= 1 && fps <= 240) || !(speed >= 1 && speed <= 2000))
    {
        output.innerHTML = "Please enter a frame rate from 1 to 240 and a speed from 1 to 2000.";
        return;
    }

    var deltaTime = 1 / fps;
    var perFrame = speed * deltaTime;
    var withoutDelta = 5 * fps;

    output.innerHTML = "Each frame lasts <b>" + (deltaTime * 1000).toFixed(1) + " ms</b> (&Delta;t = " + deltaTime.toFixed(4) + " s).<br>"
        + "Without delta time (5 pixels every frame): <b>" + withoutDelta + " pixels</b> per second.<br>"
        + "With delta time: <b>" + perFrame.toFixed(2) + " pixels</b> per frame, which adds up to <b>" + (perFrame * fps).toFixed(0) + " pixels</b> per second.";
}

function setUpCalculator()
{
    document.getElementById("calculate").addEventListener("click", calculateMovement);
}

window.addEventListener("load", setUpCalculator);
