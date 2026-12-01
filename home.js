var facts = [
    "Every Minecraft world is calculated from its seed, not stored. Share the seed and your friend gets exactly the same world!",
    "Ken Perlin won an Academy Award in 1997 for inventing Perlin noise. An Oscar, for a noise function!",
    "You only need 23 people in a room for a better than even chance that two of them share a birthday.",
    "In Space Invaders, the aliens speed up as you shoot them because the hardware has fewer of them left to move.",
    "Minecraft's Steve is built from just 72 triangles.",
    "Coyote time lets you jump for about 0.1 seconds after running off a ledge. The game is secretly on your side!",
    "The \"minimal standard\" random number generator just multiplies by 16807 and keeps the remainder, over and over.",
    "SHA-256 has 2 to the power of 256 possible outputs. Written out, that number has 78 digits!",
    "Old PCs had a Turbo button, and switching it off slowed the computer down so old games ran at the right speed."
];

var currentFact = 0;

function showRandomFact()
{
    var next = Math.floor(Math.random() * facts.length);

    while (next == currentFact)
    {
        next = Math.floor(Math.random() * facts.length);
    }

    currentFact = next;
    document.getElementById("fact").innerHTML = facts[currentFact];
}

function setUpHome()
{
    document.getElementById("newFact").addEventListener("click", showRandomFact);
    showRandomFact();
}

window.addEventListener("load", setUpHome);
