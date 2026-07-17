# 📚 Wordly - Single Page Application (SPA)

A modern, responsive Single Page Application (SPA) dictionary built using **HTML**, **CSS**, and **JavaScript**. The application allows users to search for English words and instantly retrieve their meanings, pronunciation, examples, synonyms, and other related information using the **Free Dictionary API**.

---

## 📖 Project Overview

Wordly is an interactive dictionary application designed to provide a seamless user experience without requiring page reloads. It demonstrates the use of modern web development concepts including asynchronous API requests, dynamic DOM manipulation, event handling, responsive design, and client-side storage.

This project was developed as part of the **Summative Lab: Single Page Application (SPA)**.

---

## 🎯 Objectives

The application enables users to:

- Search for English words
- View word definitions
- View pronunciation and phonetic spelling
- Listen to pronunciation audio
- View example sentences
- View synonyms and antonyms
- Save favorite words
- Switch between Light and Dark Mode
- Experience a responsive interface on desktop and mobile devices

---

## 🚀 Features

### 🔍 Word Search

- Search for any English word
- Instant search using Fetch API
- No page refresh required

### 📖 Dictionary Information

Displays:

- Word
- Phonetic spelling
- Pronunciation audio
- Part of speech
- Definitions
- Example sentences
- Synonyms
- Antonyms
- Source URL

### ❤️ Favorites

- Save favorite words
- Remove favorites
- Favorites stored using Local Storage
- Click a saved word to search it again

### 🌙 Dark Mode

- Toggle between Light and Dark themes
- Theme preference saved in Local Storage

### ⚡ Loading Indicator

- Displays a loading message or spinner while fetching data

### ❌ Error Handling

Handles:

- Empty input
- Invalid words
- API errors
- Network failures
- Missing audio
- Missing examples
- Missing synonyms

### 📱 Responsive Design

Works on:

- Desktop
- Laptop
- Tablet
- Mobile devices

---

# 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- Local Storage
- Free Dictionary API
- Git
- GitHub

---

# 📂 Project Structure

```
Single-Page-Application-Wordly/
│
├── index.html
├── index.js
├── style.css
├── package.json
├── package-lock.json
└── README.md
```

---

# 🌐 API Used

**Free Dictionary API**

Example Endpoint

```
https://api.dictionaryapi.dev/api/v2/entries/en/hello
```

Example Response

- Word
- Pronunciation
- Audio
- Meanings
- Definitions
- Examples
- Synonyms
- Antonyms
- Source URLs

---

# ⚙️ Installation

## Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Single-Page-Application-Wordly.git
```

## Navigate to the project

```bash
cd Single-Page-Application-Wordly
```

## Install dependencies (if any)

```bash
npm install
```

## Start the project

If using a development server:

```bash
npm start
```

or simply open:

```
index.html
```

using **Live Server** in Visual Studio Code.

---

# 💻 Usage

1. Open the application.
2. Enter a word in the search box.
3. Click **Search**.
4. View the returned dictionary information.
5. Listen to pronunciation audio.
6. Save the word to Favorites.
7. Toggle Dark Mode if desired.

---

# 🧪 Testing

The application has been tested for:

- Search functionality
- API integration
- DOM updates
- Error handling
- Audio playback
- Responsive layout
- Favorites persistence
- Theme switching

---

# 📸 Screenshots

## Home Page

*(Add screenshot here)*

---

## Search Results

*(Add screenshot here)*

---

## Dark Mode

*(Add screenshot here)*

---

## Favorites

*(Add screenshot here)*

---

# 🔮 Future Improvements

Potential enhancements include:

- Search history
- Word of the Day
- Voice search
- Offline support
- Multiple language support
- User authentication
- Vocabulary quizzes
- Flashcards
- Recently viewed words
- Export favorite words
- AI-powered suggestions

---

# 📚 Learning Outcomes

This project demonstrates understanding of:

- HTML5
- CSS3
- Responsive Web Design
- JavaScript ES6
- Fetch API
- JSON
- DOM Manipulation
- Event Handling
- Local Storage
- Error Handling
- Single Page Application (SPA) development
- Git Version Control
- GitHub Repository Management

---

# 📌 Git Workflow

Recommended commit history:

```
Initial project setup

Create application layout

Implement search form

Connect Dictionary API

Display search results

Add pronunciation audio

Implement favorites

Add dark mode

Improve error handling

Refactor JavaScript

Update README

Final testing
```

---

# 👨‍💻 Author

**Timothy Koigi**

Junior Full-Stack Developer

### Skills

- HTML5
- CSS3
- JavaScript
- React
- Flask
- MySQL
- Git & GitHub

---

# 📄 License

This project was developed for educational purposes as part of the **Summative Lab: Single Page Application (SPA)**.

Feel free to use and modify it for learning and portfolio purposes.

---

# 🙏 Acknowledgements

- Free Dictionary API
- GitHub
- Visual Studio Code
- Course instructors for the project requirements