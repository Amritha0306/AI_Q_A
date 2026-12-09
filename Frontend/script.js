const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");

// Store conversation history
let messages = [];

async function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    // Display user message
    addMessage(message, "user");

    // Store user message
    messages.push({
        role: "user",
        content: message
    });

    userInput.value = "";

    sendButton.disabled = true;

    const loadingMessage = addMessage("Thinking...", "bot");

    try {

        const response = await fetch("http://127.0.0.1:8000/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                messages: messages
            })

        });

        const data = await response.json();

        loadingMessage.textContent = data.reply;

        // Store AI response
        messages.push({
            role: "assistant",
            content: data.reply
        });

    } catch (error) {

        loadingMessage.textContent =
            "Unable to connect to the chatbot server.";

        console.error(error);

    } finally {

        sendButton.disabled = false;
        userInput.focus();

    }
}


// Display messages
function addMessage(message, sender) {

    const messageElement = document.createElement("div");

    messageElement.className =
        sender === "user" ? "user-message" : "bot-message";

    messageElement.textContent = message;

    chatBox.appendChild(messageElement);

    chatBox.scrollTop = chatBox.scrollHeight;

    return messageElement;
}


// Send message when Enter is pressed
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});