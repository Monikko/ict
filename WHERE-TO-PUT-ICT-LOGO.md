# 🎨 Where to Put ICT Logo

## 📍 Two Places Where ICT Logo Appears

### 1. **Hero Section Logo** (Main large logo at top)
   - Currently uses: URL from WordPress
   - Shows in the right side of hero section
   - Inside decorative frame

### 2. **Favicon** (Browser tab icon)
   - Currently uses: URL from WordPress
   - Shows in browser tab next to page title

---

## 🎯 Option 1: Use Local Logo File (Recommended)

### Step 1: Create Logo Folder
Create folder structure:
```
src/assets/images/logo/
```

### Step 2: Add Your ICT Logo
Place your logo file here:
```
src/assets/images/logo/ict-logo.png
```

**Recommended specs:**
- Format: PNG (with transparency)
- Size: 1000x1000 pixels minimum
- Background: Transparent
- File size: Under 500KB

### Step 3A: Update Hero Component

Edit: `src/components/Hero.jsx`

**Find this line (around line 46):**
```jsx
<img 
  src="http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/PalayanCityICT_Logo-Photoroom.png" 
  alt="Palayan City ICT Division Logo" 
  onError={(e) => e.target.style.display = 'none'}
/>
```

**Add import at top:**
```jsx
import ictLogo from '../assets/images/logo/ict-logo.png';
```

**Replace the img src:**
```jsx
<img 
  src={ictLogo}
  alt="Palayan City ICT Division Logo" 
  onError={(e) => e.target.style.display = 'none'}
/>
```

### Step 3B: Update Mandate Component

Edit: `src/components/Mandate.jsx`

**Find this line (around line 70):**
```jsx
<img 
  src="http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/PalayanCityICT_Logo-Photoroom.png" 
  alt="ICT Logo"
  onError={(e) => e.target.style.display = 'none'}
/>
```

**Add import at top:**
```jsx
import ictLogo from '../assets/images/logo/ict-logo.png';
```

**Replace the img src:**
```jsx
<img 
  src={ictLogo}
  alt="ICT Logo"
  onError={(e) => e.target.style.display = 'none'}
/>
```

### Step 3C: Update Favicon

Edit: `index.html` (root folder)

**Find this line (around line 4):**
```html
<link rel="icon" type="image/png" href="http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/PalayanCityICT_Logo-Photoroom.png" />
```

**Copy logo to public folder:**
1. Copy your logo to: `public/ict-logo.png`
2. Update the link:
```html
<link rel="icon" type="image/png" href="/ict-logo.png" />
```

### Step 4: Rebuild
```bash
npm run build
```

---

## 🎯 Option 2: Keep Using WordPress URL (Current)

**Advantage:** No code changes needed  
**Disadvantage:** Requires internet connection to load logo

Currently using:
```
http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/PalayanCityICT_Logo-Photoroom.png
```

If this URL is correct and the logo loads fine, **you don't need to do anything!**

---

## 📂 Complete File Structure (If Using Local Logo)

```
ict-react/
├── public/
│   └── ict-logo.png          ← Favicon (browser tab icon)
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── logo/
│   │       │   └── ict-logo.png  ← Main logo
│   │       └── team/
│   │           └── [employee photos]
│   └── components/
│       ├── Hero.jsx           ← Update import here
│       └── Mandate.jsx        ← Update import here
└── index.html                 ← Update favicon link here
```

---

## 🖼️ Logo Specifications

### For Hero Section:
- **Format**: PNG (transparent background)
- **Size**: 1000x1000px or larger
- **Aspect**: Square (1:1)
- **Background**: Transparent
- **Quality**: High resolution
- **File size**: Under 500KB

### For Favicon:
- **Format**: PNG or ICO
- **Size**: 512x512px (will auto-scale)
- **Aspect**: Square
- **Background**: Can have background color
- **File size**: Under 100KB

---

## ✅ Quick Steps Summary

### If you have ICT logo file ready:

1. **Create folder**: `src/assets/images/logo/`
2. **Add logo**: Put `ict-logo.png` there
3. **Copy to public**: Also put in `public/ict-logo.png`
4. **Update Hero.jsx**: Add import and change img src
5. **Update Mandate.jsx**: Add import and change img src
6. **Update index.html**: Change favicon link to `/ict-logo.png`
7. **Rebuild**: `npm run build`

---

## 🔍 Current Logo Locations in Code

### 1. Hero Component (`src/components/Hero.jsx`)
**Line ~46:**
```jsx
<img 
  src="http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/PalayanCityICT_Logo-Photoroom.png"
```

### 2. Mandate Component (`src/components/Mandate.jsx`)
**Line ~70:**
```jsx
<img 
  src="http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/PalayanCityICT_Logo-Photoroom.png"
```

### 3. HTML Head (`index.html`)
**Line ~4:**
```html
<link rel="icon" href="http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/PalayanCityICT_Logo-Photoroom.png" />
```

---

## 🎨 Alternative: Use Different Logo for Each Location

You can use different logo files for different purposes:

### Hero Section (Large display):
```
src/assets/images/logo/ict-logo-large.png (1000x1000px)
```

### Mandate Card (Medium display):
```
src/assets/images/logo/ict-logo-medium.png (500x500px)
```

### Favicon (Small display):
```
public/favicon.png (512x512px)
```

---

## ❓ Need Help?

**Tell me:**
1. Where is your ICT logo file located?
2. What is the file name?
3. I'll update the code for you!

**Or provide:**
- Path to logo file
- I'll copy it to the right location and update all references

---

## 🚀 After Adding Logo

Test to verify:
- ✅ Logo appears in hero section (large)
- ✅ Logo appears in mandate card (small)
- ✅ Favicon shows in browser tab
- ✅ Logo has transparent background (if PNG)
- ✅ No distortion or stretching

---

**Current Status:** Using WordPress URL for logo  
**To Change:** Follow Option 1 steps above
