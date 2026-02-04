# Professional Portfolio Website

A modern, fully responsive portfolio website built with vanilla HTML, CSS, and JavaScript. Features a professional design, dark mode support, and a functional contact form.

## 📁 Project Structure

```
Dummy Portfolio/
├── index.html       # Main HTML file with semantic structure
├── styles.css       # Comprehensive CSS with responsive design
├── script.js        # Enhanced JavaScript functionality
└── README.md        # This file
```

## ✨ Features

### 🎨 Design & UI
- **Modern Gradient Design** - Professional blue and purple gradients
- **Responsive Layout** - Works perfectly on mobile, tablet, and desktop
- **Dark Mode Support** - Toggle between light and dark themes with localStorage persistence
- **Smooth Animations** - Hover effects, scroll animations, and transitions
- **Professional Typography** - Clean, readable fonts with proper hierarchy

### 📱 Sections

1. **Navigation Bar**
   - Sticky navigation with smooth scrolling
   - Active link highlighting
   - Theme toggle button
   - Responsive hamburger menu (for mobile)

2. **Hero Section**
   - Profile image with flip animation on click
   - Compelling headline and subtitle
   - Call-to-action buttons
   - Floating social media icons
   - Animated background elements

3. **About Section**
   - Professional bio with key highlights
   - Focus on skills and expertise

4. **Skills & Expertise**
   - Categorized skills (Languages, Database, Backend)
   - Technology icons with hover effects
   - Visual representation of tech stack

5. **Featured Projects**
   - Project cards with descriptions
   - Technology tags for each project
   - Project dates and links
   - Hover animations

6. **Education Section**
   - Education history with institutions
   - Certifications list with checkmarks
   - Academic achievements

7. **Contact Section**
   - Contact information (Email, Phone, Availability)
   - Fully functional contact form
   - Email integration using FormSubmit
   - Form validation and feedback messages
   - Responsive two-column layout

8. **Footer**
   - Copyright information
   - Quick links to social profiles

## 🔧 Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Email Service**: FormSubmit.co (free, no backend required)
- **Design Pattern**: Responsive, Mobile-first approach
- **Styling**: CSS Custom Properties (variables), Flexbox, Grid

## 📋 How to Use

### 1. Basic Setup
Simply open `index.html` in a web browser. No server or build tools required!

### 2. Customize Content

**Update your information in `index.html`:**
- Replace "Prathamesh Rajput" with your name
- Update the subtitle and description
- Add your contact information
- Update social media links
- Add your projects and education details
- Change the email in the contact form: `https://formsubmit.co/ajax/YOUR-EMAIL@example.com`

**Update styling in `styles.css`:**
- Color scheme: Modify CSS variables in `:root`
- Fonts: Change `font-family` values
- Spacing: Adjust padding and margins
- Shadows and effects: Customize shadow values

### 3. Contact Form Configuration

The contact form uses **FormSubmit.co** for email handling (free service, no backend needed):

1. Update the email address in `script.js` (line in `initContactForm()`)
2. Change `prathamrajput709@gmail.com` to your email
3. First submission will require email verification
4. No server-side code needed!

Alternative: You can replace the FormSubmit API with your own backend service

### 4. Profile Images

- **Front image**: Set `src="Spider-Man-Emblem.png"`
- **Back image**: Set `data-back="Gemini_Generated_Image_ku1fr5ku1fr5ku1f.png"`
- Images flip when clicked with smooth animation

## 🎯 Key Features Explained

### Theme Toggle
- Click the 🌙/☀️ button to switch between light and dark modes
- Preference is saved to localStorage
- CSS variables automatically adjust all colors

### Contact Form Validation
- Validates all required fields
- Email format validation
- Provides user feedback with success/error messages
- Auto-clears after successful submission

### Smooth Scrolling
- Navigation links scroll smoothly to sections
- Works on all modern browsers
- Falls back gracefully on older browsers

### Responsive Design
- **Desktop**: Full layout with side-by-side sections
- **Tablet**: Adjusted spacing and text sizes
- **Mobile**: Single column, optimized touch targets

### Performance Optimizations
- Minimal external dependencies
- Efficient CSS animations (hardware-accelerated)
- Lazy loading of images where applicable
- Optimized JavaScript with event delegation

## 🎨 Color Scheme

**Default Colors:**
- Primary Blue: `#2563eb`
- Purple Accent: `#7c3aed`
- Light Background: `#ffffff`
- Dark Text: `#1f2937`

**Dark Mode:**
- Background: `#0f172a`
- Text: `#f1f5f9`
- Borders: `#334155`

All colors use CSS variables for easy customization!

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

1. **GitHub Pages**
   - Push to GitHub repository
   - Enable GitHub Pages in repository settings
   - Free hosting!

2. **Netlify**
   - Connect GitHub repo
   - Auto-deploys on push
   - Free HTTPS

3. **Vercel**
   - Connect GitHub/GitLab
   - Optimized for web apps
   - Free tier available

4. **Traditional Hosting**
   - Upload files to any web host
   - No special requirements
   - Works with any HTTP server

## 📧 Contact Form Email Service

The form currently uses **FormSubmit.co** which:
- ✅ Requires no backend
- ✅ Free and simple to use
- ✅ Sends emails directly to your inbox
- ✅ No data stored on external servers

**To enable emails:**
1. Update email in `script.js`
2. Submit the form once to verify
3. Confirm verification email
4. Ready to receive submissions!

## 🔒 Security

- Form submissions go directly to your email
- No data stored on servers
- Client-side validation
- CSRF protection via FormSubmit
- No cookies or tracking

## 📝 Customization Tips

1. **Change Colors**: Edit CSS variables in `:root`
2. **Modify Fonts**: Update font-family in body styles
3. **Add Sections**: Copy any section structure and customize
4. **Add More Projects**: Duplicate project-card and update content
5. **Change Icons**: Replace SVG content or use icon libraries

## 🎓 Learning Resources

- [MDN Web Docs](https://developer.mozilla.org)
- [CSS Tricks](https://css-tricks.com)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid)

## 📄 License

This portfolio template is free to use and modify for personal and commercial projects.

## 🤝 Contributing

Feel free to fork, modify, and improve this portfolio template!

## 📞 Support

For issues or questions:
1. Check the HTML comments in index.html
2. Review CSS variables for styling issues
3. Check browser console for JavaScript errors
4. Verify FormSubmit email configuration

---

**Created with ❤️ - A Modern Portfolio Template**

Last Updated: February 2026
