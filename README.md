# Portfolio Website

A React + Vite portfolio with Home, Skills, Projects and Contact sections. The contact
form sends messages straight to your email using [EmailJS](https://www.emailjs.com) —
no backend server required, so it works on a static host like GitHub Pages.

## 1. Edit your details

Open `src/siteConfig.js` and update:

- `profile` — your name, role, email, GitHub/LinkedIn links
- `skillStack` — already filled in with Flutter, Python, Django, MySQL, NumPy, Pandas,
  Matplotlib and Power BI, grouped into layers. Edit freely.
- `projects` — empty for now. Uncomment the example and add your real projects whenever
  they're ready; the Projects section renders them automatically. Each project can
  optionally include an `image`: drop a screenshot into `public/projects/` (e.g.
  `public/projects/my-app.png`) and reference it as `"/projects/my-app.png"`, or use a
  full `https://` URL. Leave `image` out to show the card without one.

## 2. Set up EmailJS (so messages reach your inbox)

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. **Add an email service**: dashboard → *Email Services* → connect your Gmail/Outlook/etc.
   Note the **Service ID**.
3. **Create a template**: dashboard → *Email Templates* → *Create New Template*. Use
   variables matching the form: `{{from_name}}`, `{{from_email}}`, `{{message}}`. Set the
   "To email" field to your own address. Note the **Template ID**.
4. **Get your public key**: dashboard → *Account* → *General* → **Public Key**.
5. Paste all three into `src/siteConfig.js`:

   ```js
   export const emailjsConfig = {
     serviceId: "service_xxxxxxx",
     templateId: "template_xxxxxxx",
     publicKey: "xxxxxxxxxxxxxxxx",
   };
   ```

That's it — the form in `src/components/Contact.jsx` already calls `emailjs.send(...)`
with the name, email and description fields.

## 3. Run it locally

```bash
npm install
npm run dev
```

Visit the URL shown in the terminal (usually `http://localhost:5173`).

## 4. Deploy to GitHub Pages

1. Create a new GitHub repository and push this project to it.
2. In `package.json`, update the `homepage` field to match your repo:

   ```json
   "homepage": "https://your-username.github.io/your-repo-name"
   ```

3. Install dependencies if you haven't already, then deploy:

   ```bash
   npm install
   npm run deploy
   ```

   This runs `vite build` and pushes the `dist` folder to a `gh-pages` branch using the
   `gh-pages` package (already included in `devDependencies`).

4. On GitHub: **Settings → Pages → Build and deployment → Source** → select the
   `gh-pages` branch (root). Your site will be live at the `homepage` URL within a
   minute or two.

> `vite.config.js` is already set to `base: './'`, so the build uses relative paths and
> works regardless of your repository name — no extra config needed there.

## Project structure

```
src/
  siteConfig.js        ← your name, links, skills, projects, EmailJS keys
  index.css             ← all styling (design tokens at the top)
  components/
    Navbar.jsx
    Hero.jsx
    Skills.jsx
    Projects.jsx
    Contact.jsx          ← the EmailJS contact form
    Footer.jsx
```
