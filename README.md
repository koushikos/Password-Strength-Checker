# Password-Strength-Checker
A modern Password Strength Checker built using HTML, CSS, and JavaScript. It analyzes passwords in real time, checks length, uppercase, lowercase, numbers, and special characters, and displays strength levels (Weak to Very Strong) with a dynamic progress bar and smooth UI animations. Fully responsive and beginner-friendly project.

## Features

- **Show/Hide Password Toggle** - Easily view or hide your password while typing
- **Real-time Strength Checking** - Instant feedback as you type
- **Visual Strength Indicator** - Animated bar shows password strength level
- **5-Point Checklist** - Visual validation of password requirements
- **Shake Animation** - Warning animation for very weak passwords
- **Color-Coded Levels** - Easy-to-understand color system

## Password Strength Levels

| Level | Criteria | Color |
|-------|----------|-------|
| **Weak** | Less than 6 characters | 🔴 Red |
| **Medium** | 6-8 characters with at least 2 conditions met | 🟠 Orange |
| **Strong** | 8+ characters with at least 4 conditions met | 🔵 Blue |
| **Very Strong** | 12+ characters with all 5 conditions met | 🟢 Green |

## Requirements Checklist

The password must meet at least these conditions:

- ✅ At least 8 characters
- ✅ Contains uppercase letter (A-Z)
- ✅ Contains lowercase letter (a-z)
- ✅ Contains number (0-9)
- ✅ Contains special character (!@#$%^&*)

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox, gradients, and animations
- **JavaScript** - Vanilla JavaScript (no frameworks)

## File Structure

```
Password Strength Checker/
├── index.html      # Main HTML structure
├── style.css       # CSS styles
├── script.js       # JavaScript logic
└── README.md       # This file
```

## Getting Started

1. Clone or download this repository
2. Open `index.html` in any web browser
3. Start typing a password to see the strength check in action

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## License

MIT License - Feel free to use this project for any purpose.
