# WordPress iframe Integration Guide

## 🎯 How to Embed ICT React App in WordPress

### Step 1: Upload Built Files

1. After running `npm run build`, you'll have a `dist` folder
2. Upload the entire `dist` folder to your web server
3. Example location: `https://cityofpalayan.gov.ph/ict-react/`

### Step 2: Add iframe to WordPress

#### Method 1: Simple iframe (Fixed Height)

Add this HTML code to your WordPress page (use HTML block or Custom HTML widget):

```html
<iframe 
  src="https://cityofpalayan.gov.ph/ict-react/index.html" 
  width="100%" 
  height="2500" 
  frameborder="0"
  style="border: none; display: block; margin: 0; padding: 0;"
  title="ICT Division"
></iframe>
```

#### Method 2: Auto-Resizing iframe (Recommended)

```html
<div id="ict-container">
  <iframe 
    id="ict-iframe"
    src="https://cityofpalayan.gov.ph/ict-react/index.html" 
    width="100%" 
    frameborder="0"
    style="border: none; display: block; min-height: 2000px;"
    title="ICT Division"
  ></iframe>
</div>

<script>
  // Auto-adjust iframe height
  const iframe = document.getElementById('ict-iframe');
  
  // Initial height
  iframe.style.height = '2500px';
  
  // Listen for resize messages from iframe
  window.addEventListener('message', function(e) {
    if (e.origin === 'https://cityofpalayan.gov.ph') {
      if (e.data.type === 'resize') {
        iframe.style.height = e.data.height + 'px';
      }
    }
  });
  
  // Set height after load
  iframe.onload = function() {
    try {
      const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
      const height = iframeDoc.body.scrollHeight;
      iframe.style.height = height + 'px';
    } catch (e) {
      // Cross-origin, use default height
      iframe.style.height = '2500px';
    }
  };
</script>
```

### Step 3: WordPress Page Settings

#### Using Gutenberg Editor:
1. Add a **Custom HTML** block
2. Paste the iframe code
3. Preview to test
4. Publish

#### Using Classic Editor:
1. Switch to **Text** (HTML) mode
2. Paste the iframe code
3. Switch back to Visual mode
4. Preview and publish

#### Using Page Builder (Elementor, etc.):
1. Add an **HTML widget**
2. Paste the iframe code
3. Save and preview

### Step 4: Styling Tips

#### Full-Width iframe:
```css
/* Add this CSS to your WordPress theme or custom CSS */
#ict-iframe {
  width: 100%;
  max-width: 100%;
  border: none;
  display: block;
}

#ict-container {
  width: 100%;
  max-width: 100%;
  overflow: hidden;
}
```

#### Responsive Container:
```css
.ict-wrapper {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0;
}

.ict-wrapper iframe {
  width: 100%;
  border: none;
  display: block;
}
```

### Step 5: Testing Checklist

- [ ] iframe loads correctly
- [ ] All sections visible (Hero, Services, Mandate, Team, OJT)
- [ ] Carousel works (drag, buttons, auto-scroll)
- [ ] OJT dropdown works
- [ ] Responsive on mobile
- [ ] No scrollbars inside iframe
- [ ] Proper height (no white space or cut-off content)

## 🔧 Common Issues & Solutions

### Issue: iframe shows scrollbars
**Solution**: Add `scrolling="no"` and ensure proper height:
```html
<iframe scrolling="no" style="overflow: hidden;"></iframe>
```

### Issue: Content is cut off
**Solution**: Increase height value:
```html
<iframe height="3000"></iframe>
```

### Issue: Carousel not working
**Solution**: 
1. Check browser console for errors
2. Ensure JavaScript is enabled in iframe
3. Try opening iframe URL directly to test

### Issue: Styles look broken
**Solution**:
1. Check that all CSS files loaded (inspect Network tab)
2. Verify file paths in dist folder
3. Clear browser cache

### Issue: Mobile view problems
**Solution**: Add viewport meta tag and responsive CSS:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

## 📱 Mobile Optimization

Add this CSS for better mobile display:

```css
@media (max-width: 768px) {
  #ict-iframe {
    height: 3500px !important; /* Taller on mobile */
  }
}
```

## 🎨 Customizing for WordPress Theme

### Match Your Theme Colors:
Edit `src/styles/App.css` before building:
```css
:root {
  --navy: #YOUR-PRIMARY-COLOR;
  --gold: #YOUR-ACCENT-COLOR;
  /* ... */
}
```

Then rebuild:
```bash
npm run build
```

### Remove Sections:
Edit `src/App.jsx` and comment out components you don't need:
```jsx
function App() {
  return (
    <>
      <Hero />
      <ServicesStrip />
      {/* <Mandate /> - Hidden */}
      <Team />
      {/* <OJT /> - Hidden */}
    </>
  );
}
```

## 🚀 Going Live

1. **Build for production**:
   ```bash
   npm run build
   ```

2. **Upload dist folder** to your server

3. **Test the direct URL** first:
   `https://cityofpalayan.gov.ph/ict-react/index.html`

4. **Add iframe** to WordPress page

5. **Test on multiple devices**:
   - Desktop (Chrome, Firefox, Edge)
   - Mobile (iOS Safari, Chrome Mobile)
   - Tablet

6. **Publish!** 🎉

## 📞 Need Help?

- Check browser console (F12) for errors
- Test iframe URL directly in browser
- Verify all files uploaded correctly
- Check server permissions

---

**Quick Test URL**: After uploading, visit:
`https://cityofpalayan.gov.ph/ict-react/index.html`

If it works there, it will work in iframe!
