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
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Explore the manuscript Outside.">
    <title>Outside</title>
    <style>
      :root { color-scheme: light; font-family: Georgia, serif; color: #25231f; background: #f7f4ed; }
      body { max-width: 760px; margin: 0 auto; padding: 4rem 1.5rem; line-height: 1.6; }
      h1 { font-size: clamp(2.5rem, 8vw, 4.5rem); line-height: 1; margin-bottom: .5rem; }
      .intro { color: #625e55; margin-bottom: 3rem; }
      section { margin: 2rem 0; }
      h2 { font-size: 1.1rem; text-transform: uppercase; letter-spacing: .12em; color: #756b59; }
      ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: .75rem; }
      a { display: block; padding: .8rem 1rem; color: inherit; text-decoration: none; background: #fffdf8; border: 1px solid #e6dfd1; border-radius: .4rem; }
      a:hover, a:focus-visible { border-color: #8d7550; outline: none; }
      footer { margin-top: 3rem; color: #756b59; font-size: .9rem; }
    </style>
  </head>
  <body>
    <main>
      <h1>Outside</h1>
      <p class="intro">Browse the manuscript and related materials.</p>
      ${sectionMarkup}
    </main>
    <footer>Manuscript links open in the GitHub repository.</footer>
  </body>
</html>
`;

const outputDirectory = path.join(__dirname, "public");
fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(path.join(outputDirectory, "index.html"), html);
