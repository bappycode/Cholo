import { GoogleGenAI } from "@google/genai";
import { Router } from "express";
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