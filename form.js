function twoDigits(number)
{
    if (number < 10)
    {
        return "0" + number;
    }
    return "" + number;
}

function todayAsText()
{
    var today = new Date();
    return today.getFullYear() + "-" + twoDigits(today.getMonth() + 1) + "-" + twoDigits(today.getDate());
}

function showNewsletterOptions()
{
    var options = document.getElementById("newsletterOptions");

    if (document.getElementById("subscribeYes").checked)
    {
        options.style.display = "block";
    }
    else
    {
        options.style.display = "none";
    }
}

function showRating()
{
    document.getElementById("ratingValue").innerHTML = document.getElementById("rating").value;
}

function checkForm()
{
    var message = document.getElementById("formMessage");
    var wentWell = document.getElementById("wentWell").value;
    var couldBeBetter = document.getElementById("couldBeBetter").value;

    if (wentWell == "" && couldBeBetter == "")
    {
        message.innerHTML = "Please fill in at least one of the feedback boxes.";
        document.getElementById("wentWell").focus();
        return false;
    }

    if (document.getElementById("subscribeYes").checked && !confirm("You will be subscribed to the maths newsletter. Continue?"))
    {
        return false;
    }

    message.innerHTML = "";
    return confirm("Send your feedback?");
}

function clearForm()
{
    if (!confirm("Clear everything you have typed?"))
    {
        return false;
    }

    document.getElementById("newsletterOptions").style.display = "none";
    document.getElementById("ratingValue").innerHTML = "5";
    document.getElementById("formMessage").innerHTML = "";
    return true;
}

function setUpForm()
{
    var form = document.getElementById("forumForm");
    var visitDate = document.getElementById("visitDate");

    visitDate.max = todayAsText();
    visitDate.value = todayAsText();

    document.getElementById("newsletterOptions").style.display = "none";
    document.getElementById("subscribeYes").addEventListener("change", showNewsletterOptions);
    document.getElementById("subscribeNo").addEventListener("change", showNewsletterOptions);
    document.getElementById("rating").addEventListener("change", showRating);

    form.onsubmit = checkForm;
    form.onreset = clearForm;
}

window.addEventListener("load", setUpForm);
