const filename = window.location.pathname.split('/').pop();
const flip = new Audio('../audio/page_flip.mp3');

// 1. FORWARD PAGE MAP (Used by ArrowRight)
const nextPages = {
    "cover.html": "../Chapter 1 - Mara/c1.html",
    "c1.html": "../Chapter 1 - Mara/mara2.html",
    "mara2.html": "../Chapter 1 - Mara/mara3.html",
    "mara3.html": "../Chapter 2 - Mara/c2.html",
    "c2.html": "../Chapter 2 - Mara/mara5.html",
    "mara5.html": "../Chapter 2 - Mara/mara6.html",
    "mara6.html": "../Chapter 3 - John/c3.html",
    "c3.html": "../Chapter 4 - John/c4.html",
    "c4.html": "../Chapter 4 - John/john8.html",
    "john8.html": "../Chapter 5 - Mara/c5.html",
    "c5.html": "../Chapter 5 - Mara/mara10.html",
    "mara10.html": "../Chapter 6 - Mom/c6.html",
    "c6.html": "../Chapter 7 - John/c7.html",
    "c7.html": "../Chapter 8 - Mara/c8.html",
    "c8.html": "../Epilogue/ep.html",
    "ep.html": "../Author's Note/note.html"
};

// 2. BACKWARD PAGE MAP (Used by ArrowLeft)
const prevPages = {
    "mara2.html": "../Chapter 1 - Mara/c1.html",
    "mara3.html": "../Chapter 1 - Mara/mara2.html",
    "c1.html": "../Cover & Blurb/cover.html",
    "mara6.html": "../Chapter 2 - Mara/mara5.html",
    "mara5.html": "../Chapter 2 - Mara/c2.html",
    "c2.html": "../Chapter 1 - Mara/mara3.html",
    "c3.html": "../Chapter 2 - Mara/mara6.html",
    "c4.html": "../Chapter 3 - John/c3.html",
    "c5.html": "../Chapter 4 - John/john8.html",
    "john8.html": "../Chapter 4 - John/c4.html",
    "mara10.html": "../Chapter 5 - Mara/c5.html",
    "c6.html": "../Chapter 5 - Mara/mara10.html",
    "c7.html": "../Chapter 6 - Mom/c6.html",
    "c8.html": "../Chapter 7 - John/c7.html",
    "ep.html": "../Chapter 8 - Mara/c8.html",
    "note.html": "../Epilogue/ep.html",
};

// Helper function to play sound and navigate
function flipToPage(destination) {
    if (!destination) return;

    flip.addEventListener('ended', () => {
        window.location.href = destination;
    });

    flip.play().catch(() => {
        window.location.href = destination;
    });
}

// Helper function to verify password
function checkPassword() {
    const password = prompt("What is the password to edit?");
    if (password === null) return false;
    if (password === "0713") {
        alert("Access granted.");
        return true;
    } else {
        alert("Access denied.");
        return false;
    }
}

function checkpasswordToPublish() {
    const password = prompt("What is the password to edit?");
    if (password === null) return false;
    if (password === "0713") {
        navigator.clipboard.writeText(document.documentElement.outerHTML);
        alert("Code copied!");
        alert("Filename is: " + window.location.pathname.split('/').pop());
    } else {
        alert("Access denied.");
        return false;
    }
}
// 3. KEYBOARD LISTENER
document.addEventListener("keydown", (event) => {
    const text = document.getElementById("edit");

    // ---> RIGHT ARROW LOGIC <---
    if (event.key === "ArrowRight") {
        if (text && text.isContentEditable) return; // Don't flip page while typing
        flipToPage(nextPages[filename]);
    }

    // ---> LEFT ARROW LOGIC <---
    if (event.key === "ArrowLeft") {
        if (text && text.isContentEditable) return; // Don't flip page while typing
        flipToPage(prevPages[filename]);
    }

    // ---> TOGGLE EDIT (Ctrl+E / Cmd+E) <---
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "e") {
        event.preventDefault();

        if (!text) {
            alert('No element with id="edit" found.');
            return;
        }

        if (text.isContentEditable) {
            text.contentEditable = "false";
            return;
        }

        if (checkPassword()) {
            text.contentEditable = "true";
            text.focus();
        }
    }

    // ---> ADD PARAGRAPH & EDIT ("e" key) <---
    if (event.key === 'e' && !event.ctrlKey && !event.metaKey) {
        if (text && text.isContentEditable) return;
        event.preventDefault();
        if (!text) {
            alert('No element with id="edit" found.');
            return;
        }

        // Ignore if already editing so you can type the letter "e" normally
        if (checkPassword()) {
            text.contentEditable = "true";
            text.focus();

            // 1. Use 'let' at the top so it can be reassigned if needed
            let innertext = prompt("What do you want your text to be?");
    
            // 2. Check for null (Cancel) or empty string (OK with nothing typed)
            if (innertext === null || innertext.trim() === "") {
                innertext = "Click to edit. Ctrl+E again to turn off editing mode.";   
             }

            const newParagraph = document.createElement('p');
    
            // 3. Use textContent instead of innerHTML for safety
            newParagraph.textContent = innertext;
            newParagraph.classList.add('second');

            // Target the <div class="text"> container instead of the whole body
            const textContainer = document.querySelector('.text');
            textContainer.append(newParagraph);
        }


    }
    // Help Function
    if (event.key === "h"){
        if (text && text.isContentEditable) return;
        event.preventDefault();
        const message = `• Press right arrow to turn the page forward
    • Press left arrow to turn the page backward
    • Press Ctrl + e to edit (it includes a password)
    • Press E to add a paragraph (also includes password. Also if you want to add a paragraph, you have to turn off editing mode.)
    • Press p to copy and rewrite the HTML code
    • Press the page number to go back to the cover/table of contents`;
        alert(message)
    } 

    if (event.key === "p") {
        if (text && text.isContentEditable) return;
        event.preventDefault();
        if (confirm("Do you want to copy the HTML code to rewrite?")) {
            checkpasswordToPublish();
        }
    }

    
});
// Strip formatting when pasting into editable areas
document.addEventListener('paste', (event) => {
    const text = document.getElementById('edit');
    if (text && text.isContentEditable) {
        event.preventDefault();
        
        // Get plain text from the clipboard without any fonts or styles
        const plainText = (event.clipboardData || window.clipboardData).getData('text/plain');
        
        // Insert the clean text at the cursor position
        document.execCommand('insertText', false, plainText);
    }
});
