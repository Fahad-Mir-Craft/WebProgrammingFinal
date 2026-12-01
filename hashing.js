const button = document.getElementById('submit');
const input = document.getElementById('input');
const output = document.getElementById('output');


button.addEventListener("click", () =>
{
    const inputs = input.value;
    hash(inputs);
});

function hash(inputs)
{
    let characters = "0123456789abcdefghijklmnopqrstuvwxyz";
    let hash = "";
    for (let i = 0; i<inputs.length; i++)
    {
        let charhash = ((7*(inputs.charCodeAt(i)) + 5)) % characters.length;
        hash += characters[charhash];
    }
    output.textContent = hash;
}