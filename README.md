# DSA Hint Bot

A Chrome browser extension that provides intelligent hints for Data Structures and Algorithms (DSA) problems on LeetCode and CodeForces. The extension uses Google's Gemini AI to generate conceptual hints that help you understand the problem-solving approach without giving away the direct answer.

## Features

- 🤖 **AI-Powered Hints**: Uses Google Gemini 1.5 Flash for intelligent hint generation
- 🎯 **Conceptual Learning**: Focuses on problem-solving concepts rather than direct answers
- 🌐 **Multi-Platform Support**: Works on LeetCode and CodeForces
- 💡 **One-Click Access**: Simple button interface integrated into problem pages
- 🎨 **Modern UI**: Clean, responsive modal interface for displaying hints
- ⚡ **Fast & Lightweight**: Minimal performance impact on your browsing experience

## Installation

### Prerequisites

1. **Google Gemini API Key**: You'll need a Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. **Chrome Browser**: The extension is designed for Chrome/Chromium-based browsers

### Setup Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/dsa-hint-bot.git
   cd dsa-hint-bot
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure API Key**
   - Copy `env.example` to `.env`
   - Replace `your_actual_api_key_here` with your actual Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Keep the `.env` file secure and never commit it to version control

4. **Build the Extension**
   ```bash
   npm run build
   ```

5. **Load Extension in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the project folder

## Usage

1. **Navigate to a Problem**: Go to any problem page on LeetCode or CodeForces
2. **Click the Hint Button**: Look for the blue "💡 Get Hint" button in the top-right corner
3. **Get Your Hint**: The AI will analyze the problem and provide a conceptual hint
4. **Learn & Solve**: Use the hint to guide your problem-solving approach

## How It Works

### Problem Detection
The extension automatically detects which platform you're on:
- **LeetCode**: Extracts title and description from the problem page
- **CodeForces**: Parses the problem statement and title

### Hint Generation
1. Problem information is sent to Google's Gemini AI
2. The AI generates a conceptual hint focusing on:
   - Key algorithmic concepts
   - Data structure considerations
   - Problem-solving approach
   - Time/space complexity hints

### User Interface
- **Modern Modal**: Clean, responsive design that doesn't interfere with the problem page
- **Loading States**: Visual feedback while generating hints
- **Error Handling**: Clear error messages for API issues or configuration problems

## Configuration

### API Key Security
For production use, consider these security options:
- Use environment variables
- Implement secure storage in the extension
- Use a backend proxy to hide the API key

### Customization
You can modify the hint generation by editing the system instruction in `background.js`:
```javascript
systemInstruction: "You are a DSA assistant. Your job is to provide concise, conceptual hints for competitive programming problems without giving away the direct answer. Focus on the core idea or algorithm to consider. Keep hints under 100 words and focus on the key insight needed."
```

## Development

### Project Structure
```
dsa-hint-bot/
├── manifest.json          # Extension configuration
├── background.js          # Service worker (AI integration)
├── content.js             # Content script (UI & DOM interaction)
├── package.json           # Dependencies and build scripts
├── build.js              # Build script for bundling
├── env.example           # Environment variables template
├── .gitignore           # Git ignore rules
├── icon.png             # Extension icon
└── README.md            # This file
```

### Build Process
The extension uses esbuild for bundling:
```bash
npm run build  # Bundles background.js to dist/
```

### Adding New Platforms
To support additional platforms, add a new function in `content.js`:
```javascript
function getNewPlatformQuestion() {
  // Extract title and description from the new platform
  return { title, description };
}
```

Then update the `getQuestionInfo()` function to include the new platform.

## Troubleshooting

### Common Issues

1. **"API key not configured"**
   - Make sure you've set your Gemini API key in `background.js`
   - Check that the API key is valid and has proper permissions

2. **"Could not find question title or description"**
   - Ensure you're on a problem page (not a list or discussion page)
   - The extension currently supports LeetCode and CodeForces only

3. **"Failed to generate hint"**
   - Check your internet connection
   - Verify your API key is working
   - Try refreshing the page and clicking the hint button again

### Debug Mode
To enable debug logging, add this to `background.js`:
```javascript
console.log("DSA Hint Bot: Debug mode enabled");
```

## Contributing

We welcome contributions! Here's how you can help:

### 🚀 **Getting Started**
1. **Fork the repository** on GitHub
2. **Clone your fork** locally
3. **Create a feature branch**: `git checkout -b feature/your-feature-name`
4. **Make your changes** and test thoroughly
5. **Commit your changes**: `git commit -m "Add your feature"`
6. **Push to your fork**: `git push origin feature/your-feature-name`
7. **Create a Pull Request** on GitHub

### 🧪 **Testing**
- Test on both LeetCode and CodeForces
- Ensure the extension works with different problem types
- Check that hints are conceptual, not solutions

### 📝 **Guidelines**
- Keep hints educational and conceptual
- Maintain clean, readable code
- Add appropriate error handling
- Update documentation as needed

### 🐛 **Reporting Issues**
If you find a bug or have a feature request:
1. Check existing issues first
2. Create a new issue with detailed information
3. Include steps to reproduce the problem

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Disclaimer

This extension is designed for educational purposes to help users learn DSA concepts. It provides hints, not solutions, to encourage problem-solving skills development. Use responsibly and in accordance with the terms of service of the platforms you're using.

## Support

If you encounter issues or have feature requests:
1. Check the troubleshooting section above
2. Review the code for potential issues
3. Create an issue in the repository with detailed information

---

**Happy Coding! 🚀** 