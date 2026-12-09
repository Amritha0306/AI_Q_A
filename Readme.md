# AI Chatbot

A simple full-stack chatbot using a FastAPI backend and a responsive HTML/CSS/JavaScript frontend. Conversations are sent to OpenAI and the assistant's response is displayed in the browser.

## Features

- Interactive chat interface
- Conversation history
- FastAPI REST backend
- OpenAI Responses API integration
- CORS-enabled frontend/backend communication
- Loading and connection-error states

## Project Structure

```text
AI chatbot/
├── Backend/
│   ├── app.py
│   ├── requirement.txt
│   └── .env
└── Frontend/
    ├── index.html
    ├── style.css
    └── script.js

Prerequisites
Python 3.10 or newer
An OpenAI API key
Installation
1. Clone the repository:
git clone <repository-url>
cd "AI chatbot"

2. Install the backend dependencies:
cd Backend
pip install -r requirement.txt

3. Create or update Backend/.env:
OPENAI_API_KEY=your-api-key-here

Running the Application
1. Start the FastAPI server:
cd Backend
uvicorn app:app --reload

2. The backend will run at http://127.0.0.1:8000.

Open Frontend/index.html in a browser.
Alternatively, serve the frontend with a local HTTP server:
cd Frontend
python -m http.server 5500
