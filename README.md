# 🌍 Timezone Converter - Meeting Scheduler

A responsive web application that helps you convert meeting times between different timezones and add them directly to Google Calendar. Perfect for remote workers who need to manage meetings across multiple timezones.

## ✨ Features

- **Real-time Timezone Conversion**: Instantly convert meeting times between major timezones
- **Google Calendar Integration**: One-click addition to Google Calendar with correct timezone
- **Daylight Saving Time**: Automatically handles DST transitions
- **Mobile-Friendly**: Fully responsive design that works on all devices
- **Visual Time Difference**: See at a glance how far ahead or behind your timezone is
- **Multiple Timezone Support**: Supports BST, GMT, IST, EST, PST, CST, AEST, JST, and more
- **Clean Modern UI**: Beautiful gradient design with smooth animations

## 🚀 Quick Start

### Option 1: Use it directly (No installation needed)

1. Open `index.html` in any modern web browser
2. Start converting meeting times!

### Option 2: Deploy to GitHub Pages

Follow the deployment instructions below to host your own version.

## 📦 Deployment to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Name your repository (e.g., `timezone-converter`)
5. Choose **Public** (required for free GitHub Pages)
6. Click **"Create repository"**

### Step 2: Upload Your Files

#### Method A: Using GitHub Web Interface

1. In your new repository, click **"uploading an existing file"** or **"Add file" → "Upload files"**
2. Drag and drop these files:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
3. Scroll down and click **"Commit changes"**

#### Method B: Using Git Command Line

```bash
# Navigate to your project directory
cd "c:\Users\2365700\Downloads\Event Schedular"

# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Timezone converter app"

# Add your GitHub repository as remote (replace with your username and repo name)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **"Settings"** tab
3. Scroll down to **"Pages"** in the left sidebar
4. Under **"Source"**, select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **"Save"**
6. Wait 1-2 minutes for deployment

### Step 4: Access Your Website

Your website will be available at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

Example: `https://johnsmith.github.io/timezone-converter/`

## 🎯 How to Use

1. **Enter Event Name**: Type the name of your meeting or event
2. **Select Date & Time**: Choose when the meeting is scheduled
3. **Select Meeting Timezone**: Choose the timezone where the meeting is scheduled (e.g., BST)
4. **Select Your Timezone**: Choose your local timezone (defaults to IST)
5. **View Conversion**: See the converted time instantly
6. **Add to Calendar**: Click "Add to Google Calendar" to create the event

### Example Scenario

- You have a team meeting scheduled at **2:00 PM BST**
- You live in India (IST)
- Enter the details, and the app shows: **6:30 PM IST**
- Click "Add to Google Calendar" and the event is created at **6:30 PM IST**

## 🛠️ Technical Details

### Technologies Used

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern responsive design with flexbox and gradients
- **JavaScript (ES6+)**: Clean, modular code
- **Luxon**: Robust timezone conversion library by Moment.js team

### Supported Timezones

- **BST/GMT** - British Summer Time / Greenwich Mean Time
- **EST/EDT** - Eastern Standard/Daylight Time (US)
- **CST/CDT** - Central Standard/Daylight Time (US)
- **PST/PDT** - Pacific Standard/Daylight Time (US)
- **IST** - India Standard Time
- **JST** - Japan Standard Time
- **AEST/AEDT** - Australian Eastern Standard/Daylight Time
- **CET/CEST** - Central European Time
- **GST** - Gulf Standard Time (Dubai)
- **SGT** - Singapore Time

### Browser Compatibility

- ✅ Chrome/Edge (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Mobile Features

- Native date/time pickers for better UX
- Touch-friendly buttons and inputs
- Responsive layout that adapts to screen size
- Opens Google Calendar app on mobile (falls back to web if app not installed)

## 🎨 Customization

### Change Default Timezone

Edit `index.html` line 83 to change the default "My Timezone":

```html
<option value="Asia/Kolkata" selected>IST (India)</option>
```

### Modify Color Scheme

Edit `styles.css` root variables (lines 1-13):

```css
:root {
    --primary-color: #2563eb;  /* Change primary color */
    --primary-hover: #1d4ed8;  /* Change hover color */
    /* ... other colors */
}
```

### Add More Timezones

Edit `index.html` to add options in the timezone dropdowns:

```html
<option value="Europe/Berlin">CET (Berlin)</option>
```

## 🐛 Troubleshooting

### Calendar not opening?

- **Check popup blocker**: Allow popups from your site
- **Mobile users**: Ensure you have Google Calendar app installed or use the web version
- **Browser compatibility**: Try using Chrome or Safari

### Time conversion seems wrong?

- Verify the correct timezone is selected
- Check if the meeting time is during a DST transition period
- Ensure your date/time inputs are correct

### Deployment not working?

- Ensure your repository is **Public**
- Wait 2-3 minutes after enabling GitHub Pages
- Check the Actions tab for any build errors
- Clear your browser cache and try again

## 🔒 Privacy & Security

- **No data collection**: All conversions happen in your browser
- **No server**: Pure client-side application
- **No tracking**: No analytics or cookies
- **Open source**: Review the code yourself

## 📝 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

## 🤝 Contributing

Feel free to fork this repository and make improvements! Suggestions for enhancements:

- [ ] Add recurring event support
- [ ] Save favorite timezone pairs
- [ ] Dark/light mode toggle
- [ ] Multi-event batch conversion
- [ ] Export to other calendar apps (Outlook, Apple Calendar)

## 💡 Tips

- **Keyboard shortcut**: Press `Ctrl/Cmd + Enter` to quickly add to calendar
- **Bookmark it**: Add to your browser bookmarks for quick access
- **Share the link**: Send the GitHub Pages URL to colleagues
- **Mobile home screen**: Add to home screen for app-like experience

## 📧 Support

If you encounter any issues or have questions:

1. Check the Troubleshooting section above
2. Open an issue on GitHub
3. Review the code in `script.js` for technical details

---

**Made with ❤️ for seamless timezone management**

*Last updated: October 2025*
