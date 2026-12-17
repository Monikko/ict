# ICT Division - React App

This is a React version of the Palayan City ICT Division page, built with Vite for fast development and optimized for iframe embedding in WordPress.

## 🚀 Quick Start

### Development Mode
```bash
npm run dev
```
This will start the development server at `http://localhost:5173`

### Build for Production
```bash
npm run build
```
This creates an optimized build in the `dist` folder.

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
ict-react/
├── src/
│   ├── components/
│   │   ├── Hero.jsx          # Hero section
│   │   ├── ServicesStrip.jsx # Services strip
│   │   ├── Mandate.jsx        # Mission/Vision section
│   │   ├── Team.jsx           # Team carousel
│   │   └── OJT.jsx            # OJT Trainees section
│   ├── styles/
│   │   └── App.css            # All styles
│   ├── App.jsx                # Main app component
│   └── main.jsx               # Entry point
├── index.html                 # HTML template
├── vite.config.js             # Vite configuration
└── package.json               # Dependencies

```

## 🔧 Features

### ✅ Fully Functional Components
- **Hero Section**: Animated header with logo
- **Services Strip**: Key ICT services overview
- **Mandate**: Mission, vision, and division info
- **Team Carousel**: 
  - Infinite scrolling
  - Drag/swipe support
  - Auto-scroll with pause on hover
  - Previous/Next buttons
- **OJT Section**: 
  - Collapsible dropdown
  - Year tabs (2022, 2023, 2024)
  - Timeline view

### ✅ React Features Used
- **React Hooks**: useState, useEffect, useRef
- **Component Architecture**: Modular, reusable components
- **Event Handling**: Mouse, touch, and keyboard events
- **Animations**: Smooth transitions and auto-scroll

## 🌐 WordPress iframe Integration

### After building, use the production files:

1. Build the project:
   ```bash
   npm run build
   ```

2. Upload the `dist` folder to your server

3. Embed in WordPress using iframe:
   ```html
   <iframe 
     src="https://your-domain.com/ict-react/dist/index.html" 
     width="100%" 
     height="2000" 
     frameborder="0"
     style="border: none;"
   ></iframe>
   ```

### Responsive iframe (auto-adjust height):
```html
<iframe 
  id="ict-iframe"
  src="https://your-domain.com/ict-react/dist/index.html" 
  width="100%" 
  style="border: none; display: block;"
></iframe>

<script>
  // Auto-resize iframe
  window.addEventListener('message', function(e) {
    if (e.data.type === 'iframe-height') {
      document.getElementById('ict-iframe').style.height = e.data.height + 'px';
    }
  });
</script>
```

## 🎨 Customization

### Update Team Members
Edit `src/components/Team.jsx`:
```javascript
const teamMembers = [
  {
    name: 'Your Name',
    role: 'Position',
    position: 'Unit',
    photo: 'url-to-photo.jpg' // or null for placeholder
  },
  // Add more members...
];
```

### Update Colors
Edit `src/styles/App.css` CSS variables:
```css
:root {
  --navy: #1a2e5e;
  --gold: #c5a028;
  --red: #9b1c1c;
  /* ... more variables */
}
```

## 📦 Dependencies

- **React 19.3.1**: UI library
- **React DOM 19.3.1**: React rendering
- **Vite 8.4.4**: Build tool
- **@vitejs/plugin-react 6.3.1**: React plugin for Vite

## 🔍 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Carousel not working?
- Check browser console for errors
- Ensure all team member cards render
- Verify React hooks are working

### Styles not loading?
- Check that `App.css` is imported in `App.jsx`
- Clear browser cache
- Rebuild with `npm run build`

### iframe not displaying?
- Check CORS settings on your server
- Verify file paths are correct
- Ensure iframe src URL is accessible

## 📝 Development Notes

- Built with Vite for fast HMR (Hot Module Replacement)
- Uses modern React with hooks (no class components)
- All styles extracted to single CSS file
- Optimized for production with code splitting
- Ready for iframe embedding in WordPress or any CMS

## 🚀 Deployment

1. Build: `npm run build`
2. Upload `dist/` folder to your web server
3. Point iframe to the `index.html` in dist folder
4. Done! 🎉

---

**Need help?** Check the component files for inline comments and documentation.
