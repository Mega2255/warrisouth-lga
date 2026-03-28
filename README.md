# Warri South LGA — Official Homepage

Website for **Hon. Agbateyiniro Weyinmi Isaac**, Executive Chairman, Warri South Local Government Area.

Built with **React + Vite + Tailwind CSS**.

---

## 🚀 Getting Started Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production
```bash
npm run build
```

---

## 🌐 How to Deploy to Vercel (Step-by-Step)

### Option A — Deploy via GitHub (Recommended)

1. **Create a GitHub account** at https://github.com if you don't have one.

2. **Create a new repository** on GitHub:
   - Click the **+** icon → **New repository**
   - Name it: `warrisouth-lga` (or any name)
   - Set to **Public** or **Private**
   - Click **Create repository**

3. **Upload your project files** to GitHub:
   - Click **uploading an existing file**
   - Drag and drop all the project files (except `node_modules` folder)
   - Click **Commit changes**

4. **Create a Vercel account** at https://vercel.com using your GitHub account.

5. **Import your project on Vercel**:
   - Click **Add New → Project**
   - Select your GitHub repository `warrisouth-lga`
   - Vercel auto-detects Vite — leave settings as default
   - Click **Deploy**

6. **Your site is live!** Vercel gives you a free URL like:
   `https://warrisouth-lga.vercel.app`

---

### Option B — Deploy via Vercel CLI (Advanced)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Inside the project folder, run:
```bash
vercel
```

3. Follow the prompts — log in, confirm settings, and deploy.

---

## 🔗 Custom Domain Setup

Once deployed on Vercel, to connect your domain (e.g. `www.agbateyiniroweyinmi.com.ng`):

1. Go to your Vercel project → **Settings → Domains**
2. Add your domain: `agbateyiniroweyinmi.com.ng`
3. Copy the **DNS records** Vercel shows you
4. Go to your domain registrar (where you bought the domain)
5. Add those DNS records in your domain's DNS settings
6. Wait 5–30 minutes for the domain to go live ✅

---

## 📁 Project Structure

```
warrisouth/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Message.jsx
│   │   ├── Priorities.jsx
│   │   ├── Impact.jsx
│   │   ├── Projects.jsx
│   │   ├── News.jsx
│   │   ├── Engage.jsx
│   │   ├── Vision.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── vercel.json
```

---

## 📸 Adding the Chairman's Photo

In `src/components/Message.jsx`, find the image placeholder div and replace it with:

```jsx
<img
  src="/chairman.jpg"
  alt="Hon. Agbateyiniro Weyinmi Isaac"
  className="w-48 h-56 object-cover rounded-lg border-4 border-gold-400 shadow-lg"
/>
```

Then add the photo as `chairman.jpg` inside the `public/` folder.

---

## 🎨 Customizing Colors

Colors are defined in `tailwind.config.js` under `theme.extend.colors`:
- `forest` — the deep green palette
- `gold` — the gold/amber accent palette

---

Built with ❤️ for Warri South LGA.
