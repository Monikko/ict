# 🚀 Quick Start Guide - ICT React App

## ✅ Your React app is ready!

### 📍 Location
```
c:\Users\PC1\Documents\Antigravity\wordpress\ict-react\
```

---

## 🎯 Option 1: Test Locally (Development)

### Open a terminal in this folder and run:
```bash
npm run dev
```

### Then open: http://localhost:5173

**Features to test:**
- ✅ Carousel auto-scrolls
- ✅ Click Previous/Next buttons
- ✅ Drag carousel with mouse
- ✅ Click OJT dropdown
- ✅ Click year tabs (2022, 2023, 2024)
- ✅ Responsive on mobile

---

## 🌐 Option 2: Deploy to WordPress

### Step 1: Build for Production
```bash
npm run build
```

### Step 2: Upload to Server
Upload the entire `dist` folder to:
```
https://cityofpalayan.gov.ph/ict-react/
```

### Step 3: Add iframe to WordPress

Go to your WordPress page editor and add this HTML:

```html
<iframe 
  src="https://cityofpalayan.gov.ph/ict-react/index.html" 
  width="100%" 
  height="2500" 
  frameborder="0"
  style="border: none; display: block;"
  title="ICT Division"
></iframe>
```

### Step 4: Publish!

That's it! Your React app is now embedded in WordPress.

---

## 📝 Common Tasks

### Update Team Members
Edit: `src/components/Team.jsx`
```javascript
const teamMembers = [
  {
    name: 'Your Name',
    role: 'Position',
    position: 'Unit',
    photo: null // or 'url-to-photo.jpg'
  }
];
```

Then rebuild: `npm run build`

### Change Colors
Edit: `src/styles/App.css`
```css
:root {
  --navy: #YOUR-COLOR;
  --gold: #YOUR-COLOR;
}
```

Then rebuild: `npm run build`

---

## 🆘 Troubleshooting

### "npm: command not found"
Install Node.js from: https://nodejs.org

### Carousel not working?
Check browser console (F12) for errors

### iframe showing blank?
1. Check the URL is correct
2. Try opening URL directly in browser
3. Check CORS settings on server

---

## 📚 Documentation

- **Full README**: `README.md`
- **WordPress Guide**: `WORDPRESS-IFRAME-GUIDE.md`
- **Project Summary**: `PROJECT-SUMMARY.md`

---

## ✨ What Makes This Special?

### Original HTML Version:
- 3 separate files (HTML, CSS, JS)
- Manual DOM manipulation
- Harder to maintain

### React Version (This):
- ✅ Component-based architecture
- ✅ Easy to update and maintain
- ✅ Modern development tools
- ✅ Hot reload during development
- ✅ Optimized production build
- ✅ Perfect for iframe embedding

---

## 🎉 You're All Set!

Your ICT Division page is now a modern React application, ready to be embedded in WordPress or any other platform!

**Test locally** → **Build** → **Upload** → **Embed** → **Done!**
