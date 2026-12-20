const fs = require("node:fs");
const path = require("node:path");

const sections = [
  {
    title: "Front matter",
    items: [
      ["Author's Note", "Author's Note"],
      ["Cover & Blurb", "Cover & Blurb"],
    ],
  },
  {
    title: "Chapters",
    items: [
      ["Chapter 1 - Mara", "Chapter 1 - Mara"],
      ["Chapter 2 - Mara", "Chapter 2 - Mara"],
      ["Chapter 3 - John", "Chapter 3 - John"],
      ["Chapter 4 - John", "Chapter 4 - John"],
      ["Chapter 5 - Mara", "Chapter 5 - Mara"],
      ["Chapter 6 - Mom", "Chapter 6 - Mom"],
      ["Chapter 7 - John", "Chapter 7 - John"],
      ["Chapter 8 - Mara", "Chapter 8 - Mara"],
      ["Epilogue", "Epilogue"],
    ],
  },
  {
    title: "Audio",
    items: [["Audio files", "audio"]],
  },
];

const repository = "https://github.com/niabbrown713-spec/outside/tree/main";
const encodePath = (value) => value.split("/").map(encodeURIComponent).join("/");
const sectionMarkup = sections
  .map(
    ({ title, items }) => `
      <section aria-labelledby="${title.toLowerCase().replaceAll(" ", "-")}">
        <h2 id="${title.toLowerCase().replaceAll(" ", "-")}">${title}</h2>
        <ul>${items
          .map(
            ([label, folder]) =>
              `<li><a href="${repository}/${encodePath(folder)}">${label}</a></li>`,
          )
          .join("")}</ul>
      </section>`,
  )
  .join("");

const html = `<!doctype html>
<html lang="en"><head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23314834'/%3E%3Cpath d='M12 49V15h7v27h11v7zm26-1c-9-11-4-25 15-34 2 20-3 31-15 34Zm0 0c1-9 5-17 12-24' fill='none' stroke='%239eaa71' stroke-linecap='round' stroke-linejoin='round' stroke-width='4'/%3E%3C/svg%3E">
        <title>The Outside - Nia Brown</title>
        <style>
          
* {
    font-family: Georgia, Times New Roman, Garamond;
} 

:root {
    --bg: #314834;
    --text: #7e9579;
    --text-hover: #588f62;
    --heading: #608860;
    --text-2: #7c9e7c;
    scrollbar-color: var(--text) var(--bg);
}

body {
    background-color: var(--bg);
    margin: 0 102px 0;
}
.wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: larger;
    margin-bottom: 20px;
    border-bottom: #5ec77c dotted;
}

::marker {
    content: "";
}

ul {
  list-style: none;
  padding-left: 19px;
  margin: 0;
  gap: 11px;
  display: flex;
  flex-direction: column;
  border-bottom: #5ec77c dotted;
  padding-bottom: 23px;
  margin-bottom: 23px;
}

li {
  display: flex;
  align-items: center; /* Vertically centers the circle with the text */
  gap: 5px;            /* Adds clean space between the circle and link */
}

li::before {
  content: "";
  width: 10px;
  height: 16px;
  flex-shrink: 0;
  background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAfElEQVR4nGNkwAGkZuj9R+Y/y7jEiE0dhiBMo4iOGIr4myuvsBqEwpGaofcfXSM6eHPlFYohTKRohrkM2XtMpGjGZggTIcWEACOptiODN1deUe6CQWDAs4xLjLBEQgqApQfqeIFUVyCnRrgLiDUEPSlTNzNhMwjZhdjUAQD+zkeQ8FZDSAAAAABJRU5ErkJggg==");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

a {
    color: var(--text);
    text-decoration: none;
}

a:hover {
    color: var(--text-hover);
    text-decoration: underline;
}

h1, h2 {
    color: var(--heading);
}

p {
    color: var(--text-2);
}

::selection {
    background-color: var(--text-hover);
    color: #ffffff73;
}

</style>
    </head>
    <body id="edit" contenteditable="false">
        <div class="wrap">
            <h1 style="margin: 10px 0;">The Outside</h1>
            <h2 style="margin-bottom: 30px !important;font-weight: 500;margin: 0;">By Nia Brown</h2>
        </div>
        <h2 style="margin-bottom: 17px !important;font-weight: 600;margin: 0;">Table Of Contents</h2>
        <ul>
            <li><a href="../Chapter 1 - Mara/c1.html">Chapter 1 - Mara</a></li>
            <li><a href="../Chapter 2 - Mara/c2.html">Chapter 2 - Mara</a></li>
            <li><a href="../Chapter 3 - John/c3.html">Chapter 3 - John</a></li>
            <li><a href="../Chapter 4 - John/c4.html">Chapter 4 - John</a></li>
            <li><a href="../Chapter 5 - Mara/c5.html">Chapter 5 - Mara</a></li>
            <li><a href="../Chapter 6 - Mom/c6.html">Chapter 6 - Mom</a></li>
            <li><a href="../Chapter 7 - John/c7.html">Chapter 7 - John</a></li>
            <li><a href="../Chapter 8 - Mara/c8.html">Chapter 8 - Mara</a></li>
            <li><a href="../Epilogue/ep.html">Epilogue</a></li>
            <li><a href="../Author's Note/note.html">Author's Note</a></li>
        </ul>
        <h2 style="margin-bottom: 17px !important;font-weight: 600;margin: 0;">Blurb</h2>
        <p>At a house in Maine, A mom doesn't want her kids to go outside for a unknown reason. John and Mara, the kids of the story, find out that their Mom hasn't done this protecting for them for nothing. Do John and Mara leave their house to see what's really behind the door?</p>
        <!-- keep this this at bottom -->
        <script src="../Chapter 1 - Mara/cover.js"></script>
    
</body></html>
`;

const outputDirectory = path.join(__dirname, "public");
fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(path.join(outputDirectory, "index.html"), html);
