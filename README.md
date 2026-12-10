# Clear Lines

AI literacy support for UTM undergraduates. A student project for CCT333 Social Innovation at the University of Toronto Mississauga, by Adesuwa Azenabor and Haniya Masood.

Clear Lines has three features:

* **AI Use Guidelines**: 12 common school tasks sorted into Allowed, Allowed with disclosure, and Not allowed, each with its own detail page.
* **Check It First**: 4 short practice activities for spotting AI answers that need checking.
* **AI Resources**: existing UTM and U of T AI support in one place.

Clear Lines is not an official University of Toronto website. It gives general guidance only. Your course syllabus and your instructor always have the final say.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page |
| `guidelines.html` | AI Use Guidelines with search |
| `task.html` | Task detail page, filled in from `js/data.js` using `task.html?id=...` |
| `check-it-first.html` | Check It First activities |
| `resources.html` | AI Resources |
| `css/styles.css` | All styles |
| `js/main.js` | Header, footer, icons and shared helpers |
| `js/data.js` | The 12 tasks. Edit this file to change task content |
| `js/quiz.js` | The Check It First activities and scoring |
| `assets/favicon.svg` | Site icon |

## Publish on GitHub Pages

1. Create a new public repository on GitHub, for example `clear-lines`.
2. Upload every file and folder in this project, keeping the same folder structure. `index.html` must be at the top level.
3. In the repository, go to **Settings**, then **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the **main** branch and the **/ (root)** folder, then click **Save**.
5. After a minute or two, your site will be live at `https://your-username.github.io/clear-lines/`.
