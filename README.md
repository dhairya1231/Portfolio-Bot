Portfolio Bot 🤖
An AI-powered portfolio website where visitors can ask natural language questions and get real-time answers about my skills, projects, and background — powered by the Claude API.
What it does
Instead of a static portfolio that visitors scroll through, this lets anyone type a question like "What backend projects have you built?" or "Do you know MongoDB?" and get an accurate, context-aware answer instantly. The bot is fed structured context about me, so it only answers based on real information.
Tech Stack

Runtime — Node.js
Framework — Express.js
AI — Groq
Client — HTML/CSS/JS (vanilla frontend)

Project Structure
portfolio-bot/
├── server.js          # Express server + API route
├── context.js         # Personal context fed to the Claude API
├── public/
│   ├── index.html     # Frontend chat UI
│   └── style.css
├── .env               # API key (not committed)
├── .gitignore
└── package.json
How it works

User types a question in the chat UI
Frontend sends a POST /chat request to the Express backend
Backend appends the question to a system prompt containing my portfolio context
Claude API returns a response
Answer is streamed/displayed back to the user

Getting Started
Prerequisites

Node.js v18+
An Anthropic API key → console.anthropic.com

Installation
bashgit clone https://github.com/dhairya1231/Portfolio-Bot.git
cd Portfolio-Bot
npm install
Environment Variables
Create a .env file in the root:
envANTHROPIC_API_KEY=your_api_key_here
PORT=3000
Run
bashnode server.js
Visit http://localhost:3000
Example Questions

"What projects have you built?"
"What's your tech stack?"
"Do you have experience with REST APIs?"
"How can I contact you?"

Author
Dhairya Narula — B.Tech AI & Data Science, GGSIPU
GitHub · LinkedIn · dhairyanarula@gmail.com
