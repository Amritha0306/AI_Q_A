from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

client = OpenAI()

# Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: list[Message]


@app.get("/")
def home():
    return {"message": "AI Chatbot Backend is running!"}


@app.post("/chat")
def chat(request: ChatRequest):

    try:
        conversation = [
            {
                "role": message.role,
                "content": message.content
            }
            for message in request.messages
        ]

        response = client.responses.create(
            model="gpt-5.5",
            instructions="You are a helpful AI assistant. Give clear and simple answers.",
            input=conversation
        )

        return {
            "reply": response.output_text
        }

    except Exception as e:
        return {
            "reply": "Sorry, something went wrong. Please try again.",
            "error": str(e)
        }