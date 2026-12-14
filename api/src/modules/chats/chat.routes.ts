import { GoogleGenAI } from "@google/genai";
import { Router } from "express";
import rateLimit from "../../../middleware/rateLimit.ts";
import verifySignedIn from "../../../middleware/verifySignedIn.ts";
import { getGemeniKey } from "../../config/env.ts";
import { buildInstructions, getChatData } from "./chat.data.ts";


export const chatRouter = Router();
const env = getGemeniKey();

const ai = new GoogleGenAI({ apiKey: env.gemeni_api_key});

// The chat box: the web app posts { message } and gets back { reply }.
// Only signed-in users (any role), so strangers cannot use up the Gemini key.
const MAX_MESSAGE_LENGTH = 1000; // characters; keeps one message from being huge

chatRouter.post('/message', verifySignedIn, rateLimit(10), async (req, res) => {
    // 1. Read and check the message from the request body.
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!message) {
        res.status(400).send({ error: 'Write a message first.' });
        return;
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
        res.status(400).send({ error: `Keep your message under ${MAX_MESSAGE_LENGTH} characters.` });
        return;
    }

    // 2. Ask Gemini with the user's message, plus the rules and this user's own data (see chat.data.ts).
    try {
        const user = res.locals.user; // set by verifySignedIn from the sign-in cookie
        const data = await getChatData(user);

        const interaction = await ai.interactions.create({
            model: env.gemeni_model,
            system_instruction: buildInstructions(user, data),
            // Without this the model "thinks" for over a minute; minimal answers in seconds.
            generation_config: { thinking_level: 'minimal' },
            input: message,
        });
        res.send({ reply: interaction.output_text });
    } catch (error) {
        // 502: our server is fine, but the AI service it depends on failed.
        console.error('Gemini chat failed', error);
        res.status(502).send({ error: 'The assistant could not answer. Please try again.' });
    }
})