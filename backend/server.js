
import express from "express";
import "dotenv/config.js";
import {GoogleGenAI} from "@google/genai";
import {CHATBOT_PROMPT} from "./prompt.js";

const app = express();
const genai = new GoogleGenAI ({apiKey: process.env.API_KEY_GEMINI});
const GEMINI_MODEL = process.env.GEMINI_MODEL;

app.use(express.json());

// Check if server is alive
app.get("/", (req, res) => 
    {
        res.send("Backend running");
    }
);

// Chat route 
// User>Backend>Gemini>Backend>User

app.post("/api/chat", async (req,res)=> {
    const {message} = req.body;

    // Ensuring chatbot retains message history. We resend the conversation back to Gemini
    const contents = 
    [
        {
            role: "user",
            parts: [{text: "Hello, Start the conversation"}]
        }
    ]
    for (const m of message) 
    {
        contents.push({
            role: m.role === "chatbot" ? "model" : "user",
            parts: [{ text: m.text }]
        });
    }

    try {
        const response = await genai.models.generateContent({
            model: GEMINI_MODEL,
            contents: contents,
            config: {systemInstruction: CHATBOT_PROMPT},
        });

        res.json({reply: response.text});
    }
    catch (errr)
    {
        console.error("Cannot talk to Gemini", err);
        res.status(500).json({ error: "Gemini unable to reply"});
    }


});

const PORT = process.env.PORT;

app.listen(PORT, () => 
        {
            console.log(`Server running on http://localhost:${PORT}`);
        }
    )
        .on("error", (err) => 
        {
            console.error(err);
        }
    );