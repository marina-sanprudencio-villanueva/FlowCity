# FlowCity

*Design Detailed Document (DDD)*
Practical Work II, Fundamentals of Computer Engineering, Universidad Francisco de Vitoria

| | |
|---|---|
| Live web application | https://marina-sanprudencio-villanueva.github.io/FlowCity/ |
| Repository | https://github.com/marina-sanprudencio-villanueva/FlowCity |
| Product | FlowCity, a traffic planning platform for city councils, built on the maximum-flow problem |
| Team | Six members, six roles |
| Built with | HTML5, CSS3 and two small JavaScript files. No framework, no build step, no backend |
| Hosting | GitHub Pages, published from the main branch |
| Delivered | 30 December 2026 |

---

## 1. The startup

FlowCity is a fictional software company that sells a web platform to city councils. The platform takes the traffic data a council already has (counts, signal timings, bus lines, roadworks) and models the road network as a graph: junctions are nodes, streets are edges, and each street has a capacity in vehicles per hour. It then applies the Ford-Fulkerson algorithm to compute the maximum flow of the network and the minimum cut, which is the set of streets that limits everything else.

The promise is narrow and concrete: before you spend money on a new lane, a one-way street or a new sensor, FlowCity shows you which streets actually hold the city back, and what each change would do to the total flow. The site exists to sell that promise: explain the problem, show the method with a real worked example, present the team behind it, and give a council a way to ask for a demo.

The site is in English, and it is written for three readers: the mobility technician who will use the tool, the councillor who has to defend a decision in a meeting, and the resident who only wants to know why their street is going to change.

---

## 2. Product design

### 2.1 The problem

Traffic debates usually confuse two different things: total demand and where the network saturates. A council can see a queue four hundred metres long and an empty lane next to it, and conclude that the city needs more road. Often it does not. The network has enough total capacity; a small group of streets is capping the flow of the whole city, and adding capacity somewhere else does not move the number at all.

The second problem is the cost of guessing. Reversing a street or retiming signals is normally tested on the road, with residents in it. When it goes wrong, the council pays twice: once for the works and once for the complaint.

### 2.2 The product

Four tools, one shared model:

| Tool | What it does |
|---|---|
| Capacity map | Shows every street with the vehicles per hour it carries now and the maximum it could carry |
| Bottleneck detection | Returns the minimum cut: the full streets that limit the maximum flow |
| Scenario simulator | Closes, reverses or widens a street on a copy of the network and compares the two results |
| Reports | Exports the map, the bottlenecks and the comparison as a document for a council meeting |

The value proposition on the home page is the same one the whole site repeats: less congestion on the streets you already have, a first diagnosis in 48 hours using the council's own counts, and no new hardware.

### 2.3 The worked example: five streets

The site does not describe the method in the abstract. It uses one small network of five streets, with capacities, and returns to it on the product page, in the blog and on the partners page. That network is what makes the site readable for someone who is not an engineer.

Cars enter from the north and have to reach the centre through two squares, A and B:

| Street | Capacity (veh/h) | Flow after the calculation | Free space |
|---|---|---|---|
| North Avenue (entrance to A) | 900 | 800 | 100 |
| East Road (entrance to B) | 500 | 500 | 0 |
| Station Street (A to centre) | 600 | 600 | 0 |
| Link Street (A to B) | 200 | 200 | 0 |
| River Street (B to centre) | 900 | 700 | 200 |

The maximum flow is 1,300 vehicles per hour. The three full streets (East Road, Station Street and Link Street) add up to exactly 1,300: that is the minimum cut. North Avenue and River Street still have space, so widening them would not increase the flow by a single car. That single result is the argument for the whole company.

The same five streets are then used to answer three council questions:

- *Roadworks:* closing Link Street drops the flow from 1,300 to 1,100, so the council knows the cost of the works before the works start.
- *Bus lane:* a bus lane on River Street lowers its capacity from 900 to 700 and the total flow stays at 1,300, because that space was not being used.
- *One-way street:* reversing Link Street gives the same result as closing it, so it is better to leave it as it is.

Every page that uses these figures says they are a made-up example, and the FAQ repeats it.

### 2.4 Business model and plans

The pricing page is part of the product page (public/product.html#plans) and prices the network, not the number of users:

| Plan | Price | Made for | Scenarios | Reports |
|---|---|---|---|---|
| Pilot | 490 €, one payment | Trying FlowCity in one district | 3 | 1 final report |
| City | 690 € per month | One whole town or city | Unlimited | Unlimited |
| Metro | Custom quote | Several towns that share roads | Unlimited | One per town |

The commercial logic behind the table: the Pilot is the product that a council can approve without a tender, and the discount on the first month of the City plan (490 €) exists to make the step from one district to a whole city easy. The site states that FlowCity is fictional and the prices are an example.

### 2.5 How the product became a website

Each part of the product argument has a page, and no page repeats the job of another:

- The home page states the promise and the three numbers a council cares about, and links to everything else.
- The product page explains the audience, the four tools, the five-street example, the three use cases and the plans.
- The company page covers mission, vision, the origin of the idea in Practical Work I, the organisational structure and the principles we say we work by.
- The team page holds the org chart and a short profile per member, each linking to a personal page.
- The blog page takes three of the same five-street questions and writes them as short posts, plus how the project started.
- The partners page shows where five real companies would fit around the same Link Street closure, step by step.
- The contact page asks for a demo, with a form that validates in the browser.
- The FAQ page answers method and data questions and holds the legal notices: legal notice, terms of use and privacy policy.
- The 404 page keeps the brand and sends the visitor back to the home page.

---

## 3. Team and roles

| Member | Role | What the role owns on the site |
|---|---|---|
| Daniel Peña Vega | CEO (Chief Executive Officer) | Company page: mission, vision, origin story, organisational structure, principles |
| Marina San Prudencio Villanueva | CTO (Chief Technology Officer) | Repository, home page, global stylesheet, 404 page |
| Iñigo Iza Alonso | CPO (Chief Product Officer) | Product page: audience, features, the five-street example, use cases, plans and pricing |
| Pablo de Santiago Aparicio Álvarez | CMO (Chief Marketing Officer) | Blog page and partners page |
| Alejandro Urbano Gil | CFO (Chief Financial Officer) | Contact page and FAQ page, including the legal notices |
| Butros Alsayeh Hasbun | UX/UI Lead | Team page and organisational chart, plus the shared layout and styles |

### Role assignment criteria

Three criteria, in this order:

1. *The role each member wanted.* Before the pages were split, every member said which of the roles in the brief they felt closest to. The six roles were filled from those answers, not imposed. There is no COO because nobody took it and the functions it covers (delivery, compliance, unit economics) fit inside the CFO and CEO mandates, which is how the company page describes them.
2. *One role, one block of the site.* Each role came with the pages where that role's work is visible. The CMO writes the blog and chooses the partners because that is marketing work. The CPO writes the product page and the pricing because that is product work. The CFO writes the FAQ and the legal notices because that is the compliance and numbers part. The CTO keeps the repository, the shared stylesheet and the home page. The UX/UI lead keeps the org chart and the visual consistency. The CEO keeps the company narrative.
3. *Workload balance.* Each role carried one or two content pages plus that member's own personal page, and the shared technical files stayed with the CTO. Nobody took a block much bigger than anyone else's, which is what made it possible for six people to work in parallel on one small site without stepping on each other.

---

## 4. Sitemap and navigation


FlowCity/
|
+-- index.html ............................ Home
|     hero, problem, how it works, product, pilot quotes, partners strip, contact band
|
+-- 404.html .............................. custom error page (root, served by GitHub Pages)
|
+-- public/
|     +-- product.html .................... Product
|     |     audience, four tools, five-street example, three use cases, plans (#plans)
|     +-- company.html .................... Company
|     |     mission and vision, origin story, organisational structure, principles
|     +-- team.html ....................... Team
|     |     org chart by department, one card per member, mission, contact band
|     +-- team-<member>.html .............. one personal page per member
|     |     bio, role, two real photos, CV, social links, link back to the team
|     +-- blog.html ....................... Blog
|     |     index of five posts, each with its own anchor
|     +-- partners.html ................... Partners
|     |     one case (Link Street) in six steps, then the five companies
|     +-- contact.html .................... Contact
|     |     demo form with browser validation, what happens next, email
|     +-- faq.html ........................ FAQ
|           method, data, using FlowCity, legal notice (#legal), terms, privacy (#privacy)
|
+-- css/
|     +-- styles.css ...................... global stylesheet, loaded on every page
|     +-- partners.css .................... extra styles for the partners page only
|
+-- js/
|     +-- partners.js ..................... step-by-step case on the partners page
|     +-- team.js ......................... links a member to their page only if it exists
|
+-- assets/
|     +-- images/ ......................... team photos, partner logos
|     +-- docs/ ........................... each member's CV, as PDF
|
+-- data/ ................................. empty placeholder, see section 5.4
+-- README.md ............................. this document
+-- LICENSE ............................... MIT
+-- .gitignore ............................ OS, editor and dependency files


Navigation rules that hold on every page:

- The header repeats the same eight links in the same order: Home, Product, Company, Team, Blog, Partners, FAQ, Contact. The 404 page is the only exception: it keeps four (Home, Product, Team, Contact) so the page stays short.
- The footer repeats the same links in three groups (Product, Company, Legal) plus the contact link, so a visitor is never more than one click from a page.
- Root pages link with public/page.html; pages inside public/ link with ../index.html and page.html. This is the only thing that changes between the two levels, and it is the main source of errors we had (section 8).
- Cross-page anchors are used instead of duplicating content: product.html#plans, faq.html#legal, faq.html#privacy.

---

## 5. Technologies used

### 5.1 HTML5

Every page is a standalone HTML5 document: <!DOCTYPE html>, lang="en", meta charset, meta viewport and a meta description written for that page. There is no templating system and no server side include, so the header and footer are repeated in each file. That is deliberate: it is what the brief's archetype asks for (static pages in public/), and it means any member can open one file and understand the whole page without knowing a build tool.

Semantics we used on purpose:

- header, nav, main, section, footer instead of div everywhere.
- One h1 per page, and h2 for sections, so the outline is readable in the browser's document map.
- aria-labelledby on the main sections, aria-current="page" on the menu link of the page you are on, aria-label on the social links, aria-hidden="true" on decorative numbers.
- alt text on the photos and the partner logos.
- The contact form uses native HTML5 validation (required, type="email", required on the consent checkbox) instead of JavaScript, so the browser shows the error messages in the user's own language. There is no backend and no storage: the form opens the visitor's email program with the fields filled in, and the page says so under the button, which is also what the privacy policy states.

### 5.2 CSS

There is one global stylesheet, css/styles.css, loaded on every page, plus css/partners.css for the partners page only. The global file is organised in numbered blocks so it can be read from top to bottom: general rules, the layout container, header and menu, hero, stats band, sections, cards and steps, quotes, closing band, footer, inner pages, pricing table, team and CV, blog, partners, forms, error page, and one final block with every media query.

What it uses:

- *One layout container* (.container, maximum width 960 px, centred) so every page has the same left and right edge.
- *Flexbox* for the header, the hero actions, the stat rows, the partner rows and the footer columns. *CSS Grid* for the card grids (the four product tools, the pricing table, the team departments).
- *A small type scale* set once on h1, h2, h3 and p, and a single body font stack (Arial, Helvetica, sans-serif) so no page can drift.
- *Media queries at 850 px, 700 px and 600 px*: the menu stacks, the grids go to one column, the pricing table becomes a list of blocks, and the partner logos stop sitting in a fixed 160 px column.
- *prefers-reduced-motion*: the few transitions are wrapped so they only run for visitors who have not asked their system for less motion.
- *box-sizing: border-box* on everything, so padding never breaks a width.

We wrote the CSS by hand and kept it to features from the course notes: no preprocessor, no framework, no utility classes.

### 5.3 JavaScript

The brief allows client-side JavaScript but does not require it. We used two small files, both written as an improvement on a page that already works without them:

*js/partners.js (25 lines)* turns the six-step Link Street case into a step navigator. Without JavaScript the six steps are all visible, one after another, and the step buttons stay hidden. With JavaScript the script shows one step at a time and marks the active button with aria-pressed. It uses querySelectorAll, forEach, addEventListener, hidden and setAttribute, all from the course notes.

*js/team.js (44 lines)* solves a real problem we had: the team menu linked to personal pages that did not exist yet, which produced 404s. The script reads a data-profile attribute on each member's name, tries to fetch that page, and only then turns the name into a link and pulls the member's portrait into the org chart. If the page is missing, the name stays as plain text and the visitor never sees a broken link. It uses fetch, DOMParser, async/await, try/catch, new URL and closest, and it checks that the portrait comes from the same origin before using it.

Neither file touches storage, cookies or any external service, and neither needs a backend. Both are loaded with defer or at the end of the body, so the page renders first.

### 5.4 Folders and assets

- assets/images/: two real photographs per member, as marina-1.jpg and marina-2.jpg, and the five partner logos. The photos were provided by each member, not generated.
- assets/docs/: the CVs as PDF, named <member>-cv.pdf, downloaded from the personal pages with a normal link.
- data/: created with a .gitkeep because the archetype allows it, and left empty. We considered loading the partner list from a JSON file with fetch, and decided against it: five partners are written once in partners.html, and a JSON file would have added a request and a failure mode for no benefit. The decision is written here instead of pretending the folder does something.
- .gitignore: .DS_Store, Thumbs.db, .vscode/, .idea/, *.swp, *~, node_modules/, *.log. Nothing generated is tracked.

### 5.5 Deployment

GitHub Pages serves the repository from the main branch. index.html sits in the root, so it is the landing page, and 404.html in the root is served automatically for any address that does not exist. All paths are relative, so the site works both at https://<user>.github.io/FlowCity/ and from a local copy.

The professor's account momartinufv was added as a collaborator on the repository.

### 5.6 What we learned with these technologies

- How a static site is really served: which file is the entry point, why 404.html lives in the root, and why the case of a file name matters on the server even when it does not matter on Windows.
- How relative paths behave from two different folder levels, and how to check them systematically instead of by clicking.
- How to build a layout with Flexbox and Grid, and where each one is the right tool.
- How to make a script an improvement rather than a requirement: both scripts leave the page usable when they do not run.
- How Git and GitHub Pages work together: commits, pulls, merges, conflicts, and the difference between the local copy and what the server publishes.

---

## 6. Partner selection

We needed real companies, related to the sector, with working links to their official sites. We chose five, and we chose them around the same Link Street case so each one has a specific job in the story rather than a logo on a wall:

| Company | Sector | What it does in our case |
|---|---|---|
| Yunex Traffic | Traffic signals and sensors | Reads the counts at the junctions with its signal controllers (SCOOT) |
| Cisco | Networks for roads and junctions | Carries the counts from every junction to the council in one set |
| Esri | Geographic data (ArcGIS) | Stores the street network on a map, street by street, which is the input to our model |
| PTV Group | Traffic simulation (PTV Vissim) | Simulates in detail the one junction our minimum cut points to |
| Indra | Traffic management | Lets the control room compare our prediction with what happens during the works |

Why these and not others: each covers a different stage of the same pipeline (measure, transport, model, simulate, operate), so the partners page can show six steps and say what would be missing without each company. Indra is Spanish and the other four are international companies in the same field, so a council reading the page meets names it already knows, and the pipeline they form is exactly the one our own project needed: data, map, model, simulation, control room. The FAQ states that the companies are real, that their names and logos belong to them, and that there is no real relationship with FlowCity, which is a class project.

---

## 7. How we worked as a team

### 7.1 Repository and conventions

One repository, owned by the CTO, with main as the only long-lived branch. Each member worked on their own pages and pulled before pushing. Conventions we agreed on and mostly kept:

- One commit per page or per feature, with a message that says what it does ("Add product page with audience and features").
- Lowercase file names, always, with no spaces and no accents.
- Personal files named after the member: team-<name>.html, <name>-1.jpg, <name>-cv.pdf.
- Nobody edits css/styles.css or index.html without saying so first, because those two files are shared by everyone.

### 7.2 The process

The site was built in stages, in this order, and the git log shows it:

1. *Structure* (27 Dec, 12:02). Repository, folders, .gitignore.
2. *Design system* (27 Dec, 15:49). The global stylesheet, so every page written afterwards would look the same.
3. *Home and error page* (27 Dec, 16:12 and 16:35).
4. *Personal pages* (27 to 29 Dec). Each member added their own page, photos and CV.
5. *Content pages* (27 to 29 Dec). Product, company, blog, partners, contact and FAQ, written by the member who owns that role.
6. *Integration and repair* (29 Dec). Navigation links, the FAQ rename, the legal notices, and the final check of every link and asset.
7. *Documentation* (29 to 30 Dec). This README and the licence.

More than forty commits, six authors, and every member made at least five separate pushes, which is what the brief asks for.

### 7.3 Division of work

The split in section 3 is the split we used. The CTO kept the parts that everyone depends on (repository, stylesheet, home page), each role wrote the pages where their work shows, and every member wrote their own personal page. Nobody wrote another member's page, and nobody wrote another member's bio.

---

## 8. Problems during development

These are the problems that actually cost us time, and what we did with them.

| Problem | What happened | How we solved it |
|---|---|---|
| File name case | The FAQ page was created as FAQ.html and linked as faq.html. On Windows it worked. On GitHub Pages it was a 404, because the server is case sensitive | Renamed the file to faq.html and updated every link that pointed to it |
| Relative paths from two levels | Root pages link to public/x.html, but pages inside public/ must link to ../index.html. Several menu links pointed to the wrong depth and produced 404s online | Corrected the header and footer of the inner pages, and then checked every href and src in every page against the real files instead of clicking one by one |
| Two people editing the same file | The navigation in index.html was changed from two accounts at almost the same time. Git asked for a merge, and one merge was committed with the default message still in it | Pulled before pushing, resolved the merge by hand, and agreed that shared files get one owner at a time |
| Menu links to pages that did not exist | The menu was written before the pages, so Team and the personal pages returned 404 for a while | The pages were added as each member finished, and the team page now uses js/team.js so a member's name only becomes a link once their page exists |
| A duplicate, half-finished page | A first attempt at the CEO page (public/CEO.html) stayed in the repository with paths to photos and a CV that were never uploaded | Removed it from the repository, and kept public/team-daniel.html, which is the page that is actually linked and complete |
| Photo weight | Some photos arrived at full camera resolution, one of them over 1 MB, in a project that asks for optimised images | Compressed the ones we caught and learned to resize before committing. It is the first thing we would fix with more time |
| Inconsistent styles between pages | The FAQ and the blog were written after the global stylesheet and used headings and spacing that did not match the rest | Moved the differences into css/styles.css and css/partners.css so a single file controls the look of every page |

---

## 9. Conclusions

*About the product.* The idea survived contact with the website. Writing the five-street example forced us to compute the flow and the minimum cut by hand, and the result is genuinely convincing: three full streets add up to exactly the maximum flow, and widening the two streets with free space would change nothing. That is a much stronger argument than a general claim about improving traffic, and it is the part of the site we would show first.

*About the team.* Splitting the work by role and by page worked: six people wrote in parallel without blocking each other, and every page had one owner who could explain it. The cost was in the shared files. Almost every problem in section 8 came from index.html, the stylesheet or a file name, never from the content of a page.

*About the technology.* Plain HTML, CSS and two small scripts were enough for a site of this size. There is no build step, no dependency to install and nothing to break between the repository and the published site, which for a two-day deadline mattered more than any framework would have.

*What we would do differently.* Agree lowercase file names and the folder structure before writing the first page. Give each shared file a single owner. Compress photos when they arrive, not later. And write the documentation while building, because reconstructing the decisions at the end is slower and less accurate.

*What we would keep.* The decision to reuse one small network of five streets across the product page, the blog and the partners page. It gives the site a single thread, and a reader who understands those five streets understands the company.

---

## 10. Use of AI tools
Generative artificial intelligence tools were used solely as supplementary aids during the preparation of this work (e.g. initial exploratory searches, ideation, stylistic editing, or proofreading). All factual claims, data, and technical assertions were cross-referenced and verified against authoritative sources. The group members assume full responsibility for the final submitted content.

