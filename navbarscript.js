var menuOpen = false;
var clickedBook = false;

function setMenu(open)
{
    var pagesMenu = document.getElementById("pages-menu");
    var bookIcon = document.getElementById("book-icon");

    if (open)
    {
        pagesMenu.style.display = "block";
        bookIcon.src = "bookOpen.svg";
    }
    else
    {
        pagesMenu.style.display = "none";
        bookIcon.src = "bookClosed.svg";
    }

    menuOpen = open;
}

function toggleMenu()
{
    clickedBook = true;
    setMenu(!menuOpen);
    return false;
}

function closeMenu()
{
    if (!clickedBook && menuOpen)
    {
        setMenu(false);
    }
    clickedBook = false;
}

var pullRange = 150;
var snapRange = 10;
var smoothness = 0.2;

var icons;
var moveX = [];
var moveY = [];
var mouseX = 0;
var mouseY = 0;
var mouseOnPage = false;

function trackMouse(event)
{
    mouseX = event.clientX;
    mouseY = event.clientY;
    mouseOnPage = true;
}

function forgetMouse()
{
    mouseOnPage = false;
}

function moveIcons()
{
    for (var i = 0; i < icons.length; i++)
    {
        var box = icons[i].getBoundingClientRect(); // this is a cheaper way to get the coordinates of the icon in my opinion
        var homeX = box.left + box.width / 2 - moveX[i];
        var homeY = box.top + box.height / 2 - moveY[i];

        var dx = mouseX - homeX;
        var dy = mouseY - homeY;
        var distance = Math.sqrt(dx * dx + dy * dy);

        var pull = 0;
        if (mouseOnPage && distance <= snapRange)
        {
            pull = distance;
        }
        else if (mouseOnPage && distance < pullRange)
        {
            pull = snapRange * (pullRange - distance) / (pullRange - snapRange);
        }

        var targetX = 0;
        var targetY = 0;
        if (distance > 0)
        {
            targetX = dx / distance * pull;
            targetY = dy / distance * pull;
        }

        moveX[i] += (targetX - moveX[i]) * smoothness;
        moveY[i] += (targetY - moveY[i]) * smoothness;

        icons[i].style.left = moveX[i] + "px";
        icons[i].style.top = moveY[i] + "px";
    }

    requestAnimationFrame(moveIcons);
}

function setUpNavbar()
{
    var pagesToggle = document.getElementById("pages-toggle");
    pagesToggle.onclick = toggleMenu;
    document.addEventListener("click", closeMenu);

    icons = document.getElementsByClassName("navicons");
    for (var i = 0; i < icons.length; i++)
    {
        moveX[i] = 0;
        moveY[i] = 0;
    }
    document.addEventListener("mousemove", trackMouse);
    document.documentElement.addEventListener("mouseleave", forgetMouse);
    window.addEventListener("blur", forgetMouse);
    moveIcons();
}

window.addEventListener("load", setUpNavbar);
