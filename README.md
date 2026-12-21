# Biruk & Henok Technology Solutions — Systems Portfolio

A single-page static portfolio for presenting the team's government and law enforcement systems to senior officials.

## Open the site

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | All page content, project cards, team, skills, and the briefing request form |
| `assets/css/styles.css` | Layout, theme, form styles, responsive rules, and print styles |
| `assets/css/fonts.css` | Self-hosted IBM Plex font faces |
| `assets/js/boot.js` | Adds the `js` page class (external file so the page can use a strict script policy) |
| `assets/js/main.js` | Filter, mobile menu, reveal effects, contact buttons, project media viewer, secure briefing form, print |
| `assets/js/site-config.js` | Contact email, phone, Web3Forms key or form endpoint, and project pictures and videos |
| `assets/img/logo-bh.svg` | BH hexagon logo (header, footer, briefing card, favicon) |
| `assets/img/*.jpg` | Project card images |
| `assets/media/<project>/` | Project screenshots and videos shown from the **Pictures** and **Videos** buttons |
| `assets/assets/` | Source attachments (not published; excluded by `.gitignore` and `.vercelignore`) |
| `assets/fonts/` | IBM Plex WOFF2 files (SIL Open Font License 1.1) |
| `favicon.svg` | Favicon copy of the BH logo |

## Turn on the briefing request form

Every field in the Contact form is optional, so a visitor can send a request with only the details they want to share. A filled email address must still have a valid format. The form uses one of these paths:

1. **Web3Forms (sends directly to the inbox).** Set `web3formsAccessKey` in `assets/js/site-config.js`. The form posts the message to Web3Forms, and Web3Forms emails it to the inbox linked to that key.
2. **Other form endpoint.** Set `contactEndpoint` to a form service URL, such as a Formspree form URL. Only same-origin paths and `https://` URLs are accepted. This path is used only when `web3formsAccessKey` is empty.
3. **Email app.** If no service is set and `contactEmail` is set, the form opens the visitor's email app with the message filled in and addressed to that inbox.
4. **Copy request.** If nothing is set, the form asks the visitor to use **Copy request** and send the details manually. A **Copy request** button also appears in the other paths as a fallback.

### Connect the form to birukkass4@gmail.com (Web3Forms, free)

1. Open https://web3forms.com and enter `birukkass4@gmail.com`.
2. Check that Gmail inbox for the access key. Copy the key.
3. Paste it into `assets/js/site-config.js` as `web3formsAccessKey: "your-access-key",`.
4. Commit and push the change. Vercel deploys the site again automatically.
5. Open the live site, send a test request from the Contact form, and check the Gmail inbox.

The free plan allows 250 messages per month. The access key is public by design; it only routes mail to the inbox it was made for. The site is connected with a Web3Forms access key for `birukkass4@gmail.com`, so the form sends messages directly to that inbox. If you remove the key, the form opens the visitor's email app instead. To change the inbox, edit `contactEmail` in `assets/js/site-config.js` and get a new key for it.

Example:

```js
window.PORTFOLIO_CONFIG = {
  contactEmail: "birukkass4@gmail.com",
  contactPhone: "",
  web3formsAccessKey: "your-access-key",
  contactEndpoint: "",
  briefingSubject: "Request for briefing: Government and law enforcement systems portfolio"
};
```

`contactEmail` and `contactPhone` also control the **Email the team** and **Call the team** buttons. When both fields are empty, the site shows: "Use the briefing request form, or ask the project team for direct contact details." No placeholder email or phone number appears.

## Form security

- Every text field is cleaned before use: control characters and angle brackets are removed, spaces are collapsed, and values are capped by length (also set with `maxlength` in the HTML).
- A filled email address is checked against a strict pattern. Date and format values are checked against strict patterns and allowed lists before sending.
- A hidden honeypot field blocks simple form bots.
- The form never inserts user input as HTML. Values go out only as URL-encoded text (`mailto:`) or JSON (`fetch`).
- The media viewer accepts only files under `assets/` and builds image and video elements with DOM APIs. No HTML from the config is inserted.
- The page sets a Content Security Policy: scripts, styles, fonts, images, and media load only from this site; connections go only to this site or HTTPS endpoints.
- These checks protect the browser side. If you use a form endpoint, keep server-side validation and spam checks on the form service too.

## Update the content

- **Projects** are in `index.html` inside `.project-grid`. Each card has `data-status` set to `launched`, `testing`, `demo`, or `poc`.
- **Status counts** appear in four places: the hero status card, the filter buttons, the filter summary text, and the contact briefing card. Update them when a project changes stage.
- **Stage definitions** are in the "How to read the stages" block in `index.html`.
- **Project images** are in `assets/img/`. Each card has a `<figure class="project__media">` with its image and alt text. Images are hidden in print.
- **Pictures and videos** open from the **Pictures** and **Videos** buttons at the bottom of each project card. The first picture is always the card image. Screenshots and videos come from `projectMedia` in `assets/js/site-config.js` (see below).
- **Videos** are shown only for ABIS and the AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal. The other systems have no Videos button.
- **EFP Visitor Management System** has a card picture from `assets/img/visitor.jpg` and no media buttons (no screenshots or video yet).
- **Technical skills** are in the `.skills` block in `index.html`. Each skill is an `li` with a text label and a `use` reference to an inline icon in the SVG sprite at the top of the page. Edit the labels and lists as needed; add or replace a sprite symbol when a skill changes.
- **Dates** appear in the hero card ("December 2026") and footer ("Last updated December 2026").

## Pictures and videos

The **Pictures** and **Videos** buttons read from `projectMedia` inside `assets/js/site-config.js`. The keys match the `data-project` value on each card: `fms`, `sels`, `logistics`, `suspect`, `visitor`, `abis`, `crims`, `afis`, and `cib`.

Current layout:

- **Pictures:** `fms`, `sels`, `logistics`, `suspect`, `abis`, `crims`, `afis`, and `cib` show screenshots from `assets/media/<key>/`. `visitor` has a card picture only and no buttons.
- **Videos:** only `abis` (`assets/media/abis/abis-demo.mp4`) and `afis` (`assets/media/afis/desktop-biometric-intake.mp4`) show a Videos button. The other cards have no Videos button.
- The card image is always the first picture in the Pictures viewer. Each item in `images` is added after it. Always give each picture a short `alt` text.
- Screenshots are WebP files, resized to 1600 px wide at most to keep the site fast. Videos are MP4 (H.264).
- Store all media files under `assets/`. The viewer accepts only ASCII paths that start with `assets/` (letters, digits, `.`, `_`, `/`, `-`), and the site's Content Security Policy loads media only from this site.
- `assets/assets/` holds the original attachments. Do not link to files in it directly: names with spaces or non-ASCII characters are rejected by the viewer. Copy and rename new files into `assets/media/<key>/` and add them to `projectMedia`.
- The gallery keeps the current picture visible until the next one has loaded. To move through all pictures and keep the viewer open, click the picture, use **Next** / **Previous**, press the arrow keys, or swipe left / right on a touch screen. The gallery wraps around after the last picture. **Escape** closes it and returns focus to the button that opened it.

## Content notes

- **Launched:** Ethiopia Federal Police Forensic Case Management System (officially launched, work continues, INSA certified).
- **Testing phase:** Secured Evidence and Letter Exchange System.
- **Demo:** EFP Logistics Management System, Addis Ababa Police Suspect Information Sharing System, EFP Visitor Management System.
- **Proof of concept:** ABIS, CRIMS, AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal, and the EFP Crime Investigation Bureau Official Website.
- Only the Forensic Case Management System is shown as INSA security certified, as provided.
- No metrics, client names beyond those provided, or contact details were invented.
- CRIMS is kept as written and described as "crime information management". ABIS is expanded as Automated Biometric Identification System. Adjust the text in `index.html` if the team uses different names.
- The project card images in `assets/img/` are illustrative scenes, not photographs of the systems or of the team. The Pictures and Videos buttons show the real screenshots and videos supplied by the team in `assets/media/`.
- The technical skill lists are a first list and should be confirmed by the team:
  - **Languages:** JavaScript, TypeScript, Python, Java, C#, HTML5, CSS3
  - **Frameworks & Libraries:** React, Next.js, Node.js, Express, Django, Spring Boot, .NET, Tailwind CSS
  - **Tools & DBs:** PostgreSQL, MySQL, MongoDB, Redis, Docker, Kubernetes, Git, GitHub, Linux, Nginx, Postman
- Technology icons are from Simple Icons (CC0 1.0). The logos are trademarks of their owners.
- The team roles and education are shown as given: both hold a B.Sc. in Computer Science from Hilcoe Specialized CS College. Biruk Kassahun is a full stack developer and DevOps engineer; Henok Bekele is a system architect and product engineer.

## Deploy

Upload the whole folder (without `assets/assets/`) to any static host: GitHub Pages, Netlify, Cloudflare Pages, Vercel, or an internal web server. No build step is needed.

## Print

The two "Print / save PDF" buttons open the browser print dialog. The print stylesheet shows all nine systems (even when a filter is active) and hides navigation, buttons, form, images, and decorative elements.
