# 🌟 Mouhssine Oubardan - Full Stack Developer Portfolio

A stunning dark mode portfolio website with neon effects, built with HTML, CSS, and JavaScript.

## ✨ Features

- **Dark Mode Design**: Beautiful dark background with neon cyan, pink, and purple accents
- **Neon Glow Effects**: Eye-catching neon text shadows and glowing elements
- **Responsive Design**: Fully responsive on desktop, tablet, and mobile devices
- **Smooth Animations**: Fade in, slide, and scroll animations throughout
- **Interactive Elements**: Hover effects, smooth scrolling, and dynamic form validation
- **Modern UI**: Clean, professional layout with excellent typography
- **Performance Optimized**: Fast loading and smooth interactions

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file with all sections
├── styles.css          # Complete styling with dark mode & neon effects
├── script.js           # JavaScript for interactivity
└── README.md           # This file
```

## 🚀 Quick Start

### Option 1: Direct File Opening
1. Open `index.html` in your web browser
2. That's it! The portfolio is ready to view

### Option 2: Local Server (Recommended)
For better performance and to avoid CORS issues:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server)
npm install -g http-server
http-server

# Using PHP
php -S localhost:8000
```

Then open http://localhost:8000 in your browser.

## 📋 Sections

### 1. **Navigation Bar**
- Fixed header with smooth scrolling
- Logo with neon effect
- Responsive hamburger menu on mobile

### 2. **Hero Section**
- Large, bold introduction
- Code window with TypeScript/JSX syntax highlighting
- Call-to-action buttons
- Animated star background

### 3. **About Section**
- Personal introduction
- Key information grid (location, experience, contact)
- Statistics cards showing experience metrics

### 4. **Experience Section**
- Timeline view of professional experience
- Companies: Capgemini Maroc, ALTEN Maroc
- Project details and technologies used
- Notable achievements

### 5. **Skills Section**
- Categorized skills (Frontend, Backend, Tools, Soft Skills)
- 30+ technologies and tools
- Interactive skill tags

### 6. **Projects Section**
- Featured projects with descriptions
- Technology stacks for each project
- Color-coded project headers

### 7. **Education Section**
- Master's degree (ENSA Fès)
- Bachelor's degree (EMSIG)
- Professional certifications

### 8. **Contact Section**
- Multiple contact methods
- Email, phone, LinkedIn, GitHub
- Contact form with validation

## 🎨 Color Scheme

| Color | Hex | Usage |
|-------|-----|-------|
| Cyan (Primary) | #00d4ff | Main neon accent, text highlights |
| Pink (Secondary) | #ff006e | Secondary accent, hover states |
| Purple | #9d4edd | Accent variations |
| Green | #00f5a0 | Project header accents |
| Dark Primary | #0a0e27 | Main background |
| Dark Secondary | #151932 | Card backgrounds |

## ⌨️ Customization

### Change Contact Information
Edit the following in `index.html`:
```html
<!-- Email -->
<a href="mailto:mouhssine.oubardan@hotmail.com">

<!-- Phone -->
<a href="tel:+212660847193">

<!-- LinkedIn -->
<a href="https://linkedin.com/in/...">

<!-- GitHub -->
<a href="https://github.com/Moubardan">
```

### Update Projects
Find the Projects section in `index.html` and modify:
```html
<div class="project-card">
    <div class="project-header cyan">
        <span class="project-icon">📱</span>
    </div>
    <h3 class="project-title">Your Project Title</h3>
    <p class="project-description">Your description here</p>
    <div class="project-tech">
        <span>Technology 1</span>
        <span>Technology 2</span>
    </div>
</div>
```

### Modify Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --neon-cyan: #00d4ff;
    --neon-pink: #ff006e;
    /* ... other colors ... */
}
```

## 🔧 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Features Implemented

- ✅ Smooth scroll navigation
- ✅ Mobile responsive design
- ✅ Contact form with validation
- ✅ Intersection Observer animations
- ✅ Neon glow effects
- ✅ Dark mode styling
- ✅ Parallax scrolling
- ✅ Active navigation highlighting
- ✅ Form submission handling
- ✅ Keyboard accessibility

## 🚀 Deployment

### Deploy to GitHub Pages
```bash
git clone <your-repo>
cd portfolio
git add .
git commit -m "Add portfolio"
git push origin main
```

Enable GitHub Pages in repository settings and select main branch.

### Deploy to Netlify
1. Drag and drop the folder to Netlify
2. Or connect GitHub repository
3. Site goes live automatically

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Any Web Host
1. Upload all files to your web server
2. Ensure `index.html` is the root file
3. Test all links and functionality

## 📧 Contact

- **Email**: mouhssine.oubardan@hotmail.com
- **Phone**: +212 660847193
- **LinkedIn**: linkedin.com/in/mouhssine-oubardan310423111/
- **GitHub**: github.com/Moubardan

## 📄 License

This portfolio is personal and proprietary. Feel free to use it as a template for your own portfolio.

## 🎉 Credits

Built with:
- HTML5
- CSS3 (with modern features like CSS Grid, Flexbox, Gradients)
- Vanilla JavaScript
- Google Fonts (Poppins, JetBrains Mono)

---

**Last Updated**: March 10, 2026
**Status**: ✨ Production Ready
