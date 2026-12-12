import { GoogleGenAI } from "@google/genai";
import { Router } from "express";
import verifySignedIn from "../../../middleware/verifySignedIn.ts";
import { getGemeniKey } from "../../config/env.ts";


export const chatRouter = Router();
const env = getGemeniKey();

const ai = new GoogleGenAI({ apiKey: env.gemeni_api_key});

chatRouter.get('/general', async (req, res) => {
    const interaction = await ai.interactions.create({
        model: env.gemeni_model,
        input: "explain in one line: how tomato becomes red"
    })
    console.log(interaction.output_text)
    res.send({"Message": interaction.output_text})
});

chatRouter.get('/stream', async (req, res) => {
    res.setHeader("Content-Type", "text/plain");
    const stream = await ai.interactions.create({
  model: env.gemeni_model,
  input: "Explain in one line: how AI works",
  stream: true,
});
for await (const event of stream) {
  console.log(event);
}
res.end()
})

// The chat box: the web app posts { message } and gets back { reply }.
// Only signed-in users (any role), so strangers cannot use up the Gemini key.
const MAX_MESSAGE_LENGTH = 1000; // characters; keeps one message from being huge

chatRouter.post('/message', verifySignedIn, async (req, res) => {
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

    // 2. Ask Gemini, the same way as /general above, but with the user's message.
    try {
        const interaction = await ai.interactions.create({
            model: env.gemeni_model,
            input: message,
        });
        res.send({ reply: interaction.output_text });
    } catch (error) {
        // 502: our server is fine, but the AI service it depends on failed.
        console.error('Gemini chat failed', error);
        res.status(502).send({ error: 'The assistant could not answer. Please try again.' });
    }
})