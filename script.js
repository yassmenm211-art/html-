const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section");

links.forEach(link => {
    link.addEventListener("click", function(event) {

        event.preventDefault();

        sections.forEach(section => {
            section.hidden = true;
        });

        const target = document.querySelector(this.getAttribute("href"));
        target.hidden = false;
    });
});

function showNextSection() {
    const openDialog = document.querySelector("dialog[open]");
    const nextDialog = openDialog.nextElementSibling;
    if (nextDialog) {
        openDialog.close();
        nextDialog.showModal();
    }
}

function showPreviousSection() {
    const openDialog = document.querySelector("dialog[open]");
    const lastDialog = openDialog.previousElementSibling;
    if (lastDialog) {
        openDialog.close();
        lastDialog.showModal(); 
    }
}