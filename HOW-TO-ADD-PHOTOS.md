# 📸 How to Add Employee Photos

## 🎯 Quick Answer

Edit this file: `src/components/Team.jsx`

Look for the `teamMembers` array (around line 24) and add photo URLs.

---

## 📝 Step-by-Step Guide

### Option 1: Use Online URLs (Recommended)

If photos are already uploaded to your website:

1. **Open**: `src/components/Team.jsx`

2. **Find this section** (around line 24):
```javascript
const teamMembers = [
  {
    name: 'Feliciano C. Ramos Jr.',
    role: 'Division Head',
    position: 'ICT-Officer in Charge',
    photo: null  // ← Change this
  },
  // ... more members
];
```

3. **Replace `null` with photo URL**:
```javascript
const teamMembers = [
  {
    name: 'Feliciano C. Ramos Jr.',
    role: 'Division Head',
    position: 'ICT-Officer in Charge',
    photo: 'http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/feliciano.jpg'
  },
  {
    name: 'Erren Jason Valdez',
    role: 'Staff',
    position: 'System Development & Data Management Unit',
    photo: 'http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/erren.jpg'
  },
  {
    name: 'Jorielyn Cucio',
    role: 'Staff',
    position: 'Research, Innovation & Digital Information Unit',
    photo: 'http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/jorielyn.jpg'
  },
  {
    name: 'Shamea U. Baniquet',
    role: 'Staff',
    position: 'Administrative Support & Capacity Building Unit',
    photo: 'http://cityofpalayan.gov.ph/wp-content/uploads/2026/02/shamea.jpg'
  }
];
```

4. **Save the file**

5. **Rebuild**:
```bash
npm run build
```

---

### Option 2: Store Photos Locally in Project

If you want to include photos in the React project:

#### Step 1: Create images folder
```bash
mkdir src/assets
mkdir src/assets/images
mkdir src/assets/images/team
```

#### Step 2: Copy photos to folder
Put your photos in: `src/assets/images/team/`

For example:
- `src/assets/images/team/feliciano.jpg`
- `src/assets/images/team/erren.jpg`
- `src/assets/images/team/jorielyn.jpg`
- `src/assets/images/team/shamea.jpg`

#### Step 3: Import photos in Team.jsx

At the top of `src/components/Team.jsx`, add:
```javascript
import felicianoPhoto from '../assets/images/team/feliciano.jpg';
import errenPhoto from '../assets/images/team/erren.jpg';
import jorielynPhoto from '../assets/images/team/jorielyn.jpg';
import shameaPhoto from '../assets/images/team/shamea.jpg';
```

#### Step 4: Use imported photos
```javascript
const teamMembers = [
  {
    name: 'Feliciano C. Ramos Jr.',
    role: 'Division Head',
    position: 'ICT-Officer in Charge',
    photo: felicianoPhoto
  },
  {
    name: 'Erren Jason Valdez',
    role: 'Staff',
    position: 'System Development & Data Management Unit',
    photo: errenPhoto
  },
  {
    name: 'Jorielyn Cucio',
    role: 'Staff',
    position: 'Research, Innovation & Digital Information Unit',
    photo: jorielynPhoto
  },
  {
    name: 'Shamea U. Baniquet',
    role: 'Staff',
    position: 'Administrative Support & Capacity Building Unit',
    photo: shameaPhoto
  }
];
```

#### Step 5: Rebuild
```bash
npm run build
```

---

### Option 3: Use WordPress Media Library URLs

1. **Upload photos to WordPress**:
   - Go to WordPress Admin → Media → Add New
   - Upload employee photos
   - Click each photo and copy the File URL

2. **Use those URLs in Team.jsx**:
```javascript
photo: 'https://cityofpalayan.gov.ph/wp-content/uploads/2024/12/employee-name.jpg'
```

---

## 🖼️ Photo Requirements

### Recommended Specs:
- **Format**: JPG or PNG
- **Size**: 800x1066 pixels (3:4 aspect ratio)
- **File Size**: Under 500KB each
- **Orientation**: Portrait (vertical)
- **Background**: Clean, professional background

### Why 3:4 ratio?
The CSS sets `aspect-ratio: 3/4` for the photo container, so 3:4 photos will look best.

Example sizes:
- 600x800
- 750x1000
- **800x1066** ← Recommended
- 900x1200

---

## 🎨 Photo Tips

### For Best Results:
1. **Professional headshots** work best
2. **Consistent style** - all photos should have similar:
   - Background color
   - Lighting
   - Distance/zoom level
   - Pose (all facing forward)
3. **High quality** - avoid blurry or pixelated images
4. **Proper framing** - head and shoulders, some space above head

### Poor Photo Examples ❌:
- Different backgrounds per person
- Mix of professional and casual photos
- Low resolution/blurry
- Inconsistent lighting
- Cropped too tight or too loose

---

## 🔄 After Adding Photos

1. **Test locally**:
```bash
npm run dev
```
Open http://localhost:5173 and check if photos load

2. **Check carousel**:
   - Photos should fit properly
   - No distortion
   - Consistent look across all cards

3. **Build for production**:
```bash
npm run build
```

4. **Upload to server** (if using Option 2 - local photos)

---

## 🐛 Troubleshooting

### Photos not showing?

**Check 1**: URL is correct
```javascript
// Open URL directly in browser to test
photo: 'http://cityofpalayan.gov.ph/uploads/photo.jpg'
```

**Check 2**: File path is correct (for local images)
```javascript
// Make sure file exists at this path
import photo from '../assets/images/team/name.jpg';
```

**Check 3**: CORS issues (for external URLs)
- Photos from different domains might be blocked
- Use same domain as your site

**Check 4**: File extension matches
```javascript
// If file is .png, don't use .jpg
photo: 'photo.jpg'  // ❌ Wrong if file is .png
photo: 'photo.png'  // ✅ Correct
```

### Photos look stretched or distorted?

The photos should be **3:4 ratio (portrait)**. If they're not:

**Quick Fix**: Crop them to 3:4 before uploading
- Use Photoshop, GIMP, or online tools
- Target size: 800x1066 pixels

---

## 📋 Checklist

Before deploying with photos:

- [ ] All 4 employee photos added
- [ ] Photos are 3:4 aspect ratio
- [ ] Photos are under 500KB each
- [ ] All URLs/paths are correct
- [ ] Tested locally (`npm run dev`)
- [ ] No console errors
- [ ] Carousel works smoothly
- [ ] Photos look consistent
- [ ] Built for production (`npm run build`)
- [ ] Ready to upload

---

## 💡 Pro Tips

### Use Placeholder While Testing:
```javascript
photo: 'https://via.placeholder.com/800x1066/1a2e5e/ffffff?text=Name'
```

### Lazy Loading (Already Built-In):
React will lazy load images automatically, so page loads fast even with photos.

### Image Optimization:
Before uploading, compress photos using:
- TinyPNG (https://tinypng.com)
- Squoosh (https://squoosh.app)
- ImageOptim (Mac)
- RIOT (Windows)

---

## 🎯 Example: Complete Team.jsx with Photos

```javascript
const teamMembers = [
  {
    name: 'Feliciano C. Ramos Jr.',
    role: 'Division Head',
    position: 'ICT-Officer in Charge',
    photo: 'http://cityofpalayan.gov.ph/wp-content/uploads/2024/12/feliciano.jpg'
  },
  {
    name: 'Erren Jason Valdez',
    role: 'Staff',
    position: 'System Development & Data Management Unit',
    photo: 'http://cityofpalayan.gov.ph/wp-content/uploads/2024/12/erren.jpg'
  },
  {
    name: 'Jorielyn Cucio',
    role: 'Staff',
    position: 'Research, Innovation & Digital Information Unit',
    photo: 'http://cityofpalayan.gov.ph/wp-content/uploads/2024/12/jorielyn.jpg'
  },
  {
    name: 'Shamea U. Baniquet',
    role: 'Staff',
    position: 'Administrative Support & Capacity Building Unit',
    photo: 'http://cityofpalayan.gov.ph/wp-content/uploads/2024/12/shamea.jpg'
  }
];
```

**That's it!** Save, rebuild, and your photos will appear in the carousel.

---

Need help? Check the browser console (F12) for any image loading errors!
