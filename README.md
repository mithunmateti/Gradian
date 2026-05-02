# Gradian - Marks Analysis & Learning Intelligence App

**Track. Analyze. Improve.**

Gradian is a smart web application that helps students deeply analyze their test performance and improve strategically. It acts as a personal academic coach, providing insights beyond simple marks tracking.

## 🚀 Features

- ✅ Gmail Login with OTP Authentication (Simulated)
- ✅ Class Selection (Auto-saved)
- ✅ Test Entry System with Marks Tracking
- ✅ PDF Upload Support (Question Paper & Answer Key)
- ✅ Multi-Subject Support (Physics, Chemistry, Maths, Biology, Reasoning)
- ✅ Question-Level Analysis (Mark as Correct/Incorrect/Unattempted)
- ✅ Smart Insights & Analysis
- ✅ AI-Based Feedback (Computer Opinion - unlocks after 2 tests)
- ✅ Dashboard with Test History
- ✅ Data Persistence (LocalStorage)
- ✅ Fully Responsive & Mobile-Friendly

## 📊 Complete Process Flow

1. **Welcome** - Introduction to Gradian
2. **Gmail Login** - Enter your email
3. **OTP Verification** - Verify with OTP (simulated)
4. **Select Class** - Choose Class 11 or 12
5. **Test Type (Optional)** - Major or Minor Test
6. **Test Details** - Enter test date, total marks, and your marks
7. **Upload PDFs** - Upload question paper and answer key (optional)
8. **Select Subjects** - Choose subjects you attempted
9. **Mark Questions** - Mark each question as Correct/Incorrect/Unattempted
10. **View Analysis** - Get instant insights and AI feedback
11. **Dashboard** - Track all your tests and progress

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Storage:** Browser LocalStorage
- **Deployment:** GitHub Pages

## 📦 Quick Start

### Option 1: Use Online (Recommended)

Simply visit the live app hosted on GitHub Pages:
[Your GitHub Pages URL]

### Option 2: Run Locally

1. Clone the repository:
```bash
git clone https://github.com/yourusername/gradian.git
cd gradian
```

2. Open `index.html` in your browser:
```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows
start index.html
```

Or serve with a local server:
```bash
python -m http.server 8000
# Then visit http://localhost:8000
```

## 🌐 Deploy to GitHub Pages

### Steps:

1. **Create a GitHub Repository**
   - Go to [github.com/new](https://github.com/new)
   - Name it `gradian` or any name you prefer
   - Choose Public
   - Click "Create repository"

2. **Push Your Code**
   ```bash
   # Navigate to your project directory
   cd /path/to/gradian
   
   # Initialize git (if not already done)
   git init
   git add .
   git commit -m "Initial commit: Gradian app"
   
   # Add remote
   git remote add origin https://github.com/yourusername/gradian.git
   
   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** (gear icon)
   - Scroll to **Pages** section
   - Select **Deploy from a branch**
   - Choose **main** branch and **/root** folder
   - Click Save

4. **Access Your App**
   - Wait 1-2 minutes for deployment
   - Visit `https://yourusername.github.io/gradian/`
   - Your app is now live! 🎉

## 📱 Features Breakdown

### Data Persistence
- All your data is saved locally in your browser
- Your profile, tests, and analysis persist across sessions
- Logout clears all data

### Analysis Insights
- **Basic Analysis** (Always Available)
  - Overall Score Percentage
  - Subject-wise Accuracy

- **Advanced Analysis** (After Every 2 Tests)
  - Accuracy Trends
  - Mistake Patterns
  - Weak vs Strong Topics
  - AI Feedback & Recommendations

### AI Feedback
Personalized feedback based on:
- Overall accuracy
- Subject-wise performance
- Weak areas detection
- Time management analysis
- Motivation & recommendations

## 🎨 User Interface

- Modern gradient design
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)
- Intuitive step-by-step flow
- Clear visual feedback

## 📝 How to Use

1. **Start:** Click "Get Started" on the welcome screen
2. **Login:** Enter your email (simulated Gmail login)
3. **Verify:** Enter OTP (any 6 digits will work in demo)
4. **Setup:** Select your class and optional test type
5. **Add Test:** Enter test details and your marks
6. **Upload:** Optionally upload PDF files
7. **Select Subjects:** Choose the subjects you attempted
8. **Mark Questions:** Mark 10 sample questions
9. **View Analysis:** Get instant insights and scores
10. **Dashboard:** Track all your tests

## 💾 Data Storage

This app uses **Browser LocalStorage** to persist data:
- No backend server required
- Data is stored locally on your device
- Data persists even after closing the browser
- Clear browser data to reset

## 🔄 Updates & Features

Future enhancements:
- 📈 Visual dashboards with charts
- 📄 Automatic PDF parsing
- 🎯 Personalized study planner
- 🧩 Topic-based practice recommendations
- 🏆 Gamification (streaks, XP, levels)
- 🔁 Test comparison system
- 🤖 AI mentor chat
- 📊 Export analysis as PDF

## 🤝 Contributing

We welcome contributions! Here's how:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Commit: `git commit -m 'Add amazing feature'`
5. Push: `git push origin feature/amazing-feature`
6. Open a Pull Request

## 📄 File Structure

```
gradian/
├── index.html          # Main HTML file
├── styles.css          # Styling (CSS3)
├── script.js           # JavaScript logic
├── README.md           # This file
├── .gitignore          # Git ignore rules
└── FLOw chart.png      # Process flow diagram
```

## 📋 Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- LocalStorage support

## ⚡ Performance

- Lightweight: No heavy dependencies
- Fast loading: All files served locally
- Instant response: No server calls
- Smooth animations: Hardware accelerated

## 🔒 Privacy

- All data is stored locally on your device
- No data is sent to any server
- No cookies or tracking
- You have full control over your data

## 📞 Support

For issues or questions:
1. Check the README
2. Search existing GitHub Issues
3. Create a new Issue with details

## 📜 License

This project is open source and available under the MIT License.

## 🌟 Vision

Gradian helps students move from:
> "I got low marks"

To:
> "I know exactly how to improve"

---

**Made with ❤️ for students who want to improve**

**Happy Learning! 🚀**
