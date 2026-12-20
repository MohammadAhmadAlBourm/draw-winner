# 🎯 Draw Winner Application

A professional, elegant web application for conducting random employee draws with bilingual support (Arabic/English). Built with HTML5, CSS3, JavaScript, and Bootstrap 5.

## ✨ Features

### Core Functionality
- **Excel File Import**: Upload employee lists from Excel (.xlsx, .xls) or CSV files
- **Random Winner Selection**: Cryptographically secure random selection
- **Automatic Removal**: Winners are automatically removed from the pool
- **Bilingual Support**: Switch between English and Arabic display
- **Export Winners**: Download winners list as Excel file
- **Real-time Statistics**: Live tracking of total, remaining, and winners count

### User Experience
- 🎨 Luxury gold & purple gradient theme with glassmorphism design
- ✨ Smooth animations and transitions
- 🎊 Confetti celebration on winner selection
- 📱 Fully responsive (mobile, tablet, desktop)
- ♿ Accessible (keyboard navigation, ARIA labels)
- 🌓 RTL support for Arabic language

### Technical Features
- Modular JavaScript architecture
- No inline CSS or JavaScript
- Drag & drop file upload
- Client-side data validation
- Secure random number generation
- Toast notifications for user feedback
- Loading indicators

## 📋 Required Excel Format

Your Excel file must contain these three columns (order doesn't matter):

| Column Name Options | Description |
|---------------------|-------------|
| `Employee ID` / `ID` / `id` | Unique employee identifier |
| `English Name` / `Name_EN` / `nameEn` | Employee name in English |
| `Arabic Name` / `Name_AR` / `nameAr` | Employee name in Arabic |

### Example:

| Employee ID | English Name | Arabic Name |
|-------------|--------------|-------------|
| EMP001 | Ahmed Mohamed | أحمد محمد |
| EMP002 | Sarah Johnson | سارة جونسون |
| EMP003 | Fatima Ali | فاطمة علي |

A sample file `sample_employees.xlsx` is included for testing.

## 🚀 Getting Started

### Option 1: Direct Browser Use
1. Open `index.html` in a modern web browser
2. Upload your Excel file
3. Click "Start Draw" to select winners

### Option 2: Local Server (Recommended)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Then open: http://localhost:8000
```

## 📁 Project Structure

```
draw-winner/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All styling and animations
├── js/
│   ├── app.js              # Main application logic
│   ├── ui.js               # UI updates and animations
│   ├── validation.js       # File and data validation
│   ├── data-manager.js     # State management
│   └── excel-reader.js     # Excel file parsing
├── sample_employees.xlsx   # Sample data file
└── README.md               # This file
```

## 🎮 How to Use

### Step 1: Upload Employee List
1. Click the upload area or drag & drop your Excel file
2. File will be validated and parsed automatically
3. You'll see confirmation with employee count

### Step 2: Select Display Language
- Choose between English or Arabic
- Interface direction will adjust automatically (LTR/RTL)

### Step 3: Draw Winners
1. Click "Start Draw" button
2. Watch the animated selection process
3. Winner is displayed with celebration effects
4. Winner is automatically removed from the pool
5. Repeat to draw more winners

### Step 4: Manage Results
- **Export Winners**: Download Excel file with all winners
- **Reset All**: Clear all data and start fresh

## 🔒 Data Privacy & Security

- **All processing happens locally** in your browser
- No data is sent to any server
- Files are not stored anywhere
- Secure random number generation using Web Crypto API
- No tracking or analytics

## 🎨 Design Philosophy

This application features a **luxury raffle aesthetic** with:
- **Playfair Display** for elegant headings
- **Montserrat** for clean, readable body text
- Gold and purple gradient background
- Glassmorphism effects (frosted glass cards)
- Smooth animations and micro-interactions
- Professional color scheme suitable for corporate events

## ✅ Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🛠️ Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Modern styling, animations, grid, flexbox
- **JavaScript ES6+**: Modules, async/await, classes
- **Bootstrap 5**: Responsive grid and components
- **SheetJS**: Excel file reading and writing
- **Google Fonts**: Playfair Display, Montserrat

## 🔧 Customization

### Change Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-color: #d4af37;  /* Gold */
    --accent-color: #ff6b6b;   /* Accent */
    /* ... more colors */
}
```

### Change Fonts
Update Google Fonts link in `index.html` and CSS variables:
```css
:root {
    --font-display: 'Your Display Font', serif;
    --font-body: 'Your Body Font', sans-serif;
}
```

## 📝 Application Logic Flow

```
1. User uploads Excel file
   ↓
2. File validation (type, size)
   ↓
3. Parse Excel data
   ↓
4. Data validation (required columns)
   ↓
5. Normalize data (trim, deduplicate)
   ↓
6. Build employees array
   ↓
7. User clicks "Draw Winner"
   ↓
8. Generate secure random index
   ↓
9. Select winner from array
   ↓
10. Remove winner from employees
    ↓
11. Add to winners list
    ↓
12. Update UI with animations
    ↓
13. Repeat steps 7-12 as needed
```

## 🎯 Best Practices Implemented

### HTML
✅ Semantic tags (header, main, section, footer)
✅ Only one h1 per page
✅ All images have alt attributes
✅ Labels for all form inputs
✅ Valid HTML structure
✅ Meta viewport for responsive design

### CSS
✅ CSS variables for colors and spacing
✅ Mobile-first responsive design
✅ No inline styles
✅ Minimal use of !important
✅ Modern layouts (Flexbox/Grid)
✅ Smooth transitions and animations

### JavaScript
✅ Modular architecture
✅ No inline JavaScript
✅ Event listeners instead of inline handlers
✅ Proper error handling (try/catch)
✅ No console.log in production
✅ Secure random generation

### Accessibility
✅ Keyboard navigation support
✅ ARIA labels where needed
✅ Good color contrast
✅ Focus indicators
✅ Screen reader friendly

### Performance
✅ Minified external libraries via CDN
✅ Lazy loading for images
✅ Optimized animations
✅ Efficient DOM updates

## 🐛 Troubleshooting

**File upload fails:**
- Check file format (.xlsx, .xls, or .csv)
- Ensure required columns are present
- File size must be under 10MB

**Winners not showing:**
- Check browser console for errors
- Ensure JavaScript is enabled
- Try refreshing the page

**Arabic text not displaying correctly:**
- Ensure your Excel file has UTF-8 encoding
- Try selecting Arabic language option

## 📄 License

This project is free to use for personal and commercial purposes.

## 🤝 Contributing

Feel free to customize and enhance this application for your needs!

## 📧 Support

For issues or questions, please check:
1. This README file
2. Browser console for error messages
3. Sample Excel file for correct format

---

Built with ❤️ using modern web technologies
