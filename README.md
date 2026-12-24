# Daily Coding Refresher

[Open the site](https://chandanch.github.io/daily-coding-refresher/)

One practical coding pattern a day across Python, FastAPI, JavaScript, Node.js and React.js. Predict the result, try a runnable example, then change one thing to test your understanding.

## Publishing

The site is static HTML, CSS and JavaScript. No package installation or API keys are required. Preview locally with `python3 -m http.server 8000` from this directory.

1. Check `catalog.js` for the current date in Asia/Kolkata and for previous topics. Publish at most one new post per day. Rotate through the five technologies in the order above.
2. Copy the structure of an existing article into `YYYY-MM-DD-short-slug.html` at the root. Set the title, description, canonical URL, date, article heading, version, code, output, explanation, challenge, solution and primary reference. Use illustrative data. Test the example and its edge case.
3. Prepend one object to the array in `catalog.js`. Use a unique date and filename. Include the metadata, preview code, a three-choice question, zero-based correct answer and short explanation. The home page features the newest entry. Article paths and dates must match. Keep previews under seven short lines.
4. Check the catalog with `node --check catalog.js`, check the article and quiz, and commit the post and catalog together on main. Fast-forward gh-pages to the same commit for publication. Never force-push. Check the GitHub Pages deployment and both live URLs.

The homepage renders the newest post in the featured slot and earlier posts in a three-column archive. Cover images are chosen automatically by technology. Keep the shared stylesheet and scripts from the latest article. The Quick quiz button uses each post’s preview data.

Shared assets provide syntax highlighting, copy buttons, theme and saved posts. Preferences and saved posts stay in the current browser.
