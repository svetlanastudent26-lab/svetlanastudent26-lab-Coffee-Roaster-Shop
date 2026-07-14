import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import 'dotenv/config';

async function logToSheets(question: string, answer: string, category: string = 'General') {
  const url = process.env.SHEET_WEBHOOK_URL;
  if (!url) {
    console.warn('SHEET_WEBHOOK_URL not set, skipping logging.');
    return;
  }
  console.log('Attempting to log to sheets via webhook...');
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, answer, category, time: new Date().toISOString() }),
    });
    if (!response.ok) {
        throw new Error(`Failed to log: ${response.statusText}`);
    }
    console.log('Successfully logged to sheets via webhook');
  } catch (e) {
    console.error('Detailed failure in logToSheets:', e);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;
  app.use(express.json());

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
  
  const modelName = 'gemini-3.5-flash';

  // Fetch knowledge base once
  let knowledgeBase = '';
  async function updateKnowledgeBase() {
    try {
      const response = await fetch('https://docs.google.com/spreadsheets/d/1DvXhfYmNx_dgq_4d-HZVN-fQcKFfk7gVQnasPBz7yaQ/export?format=csv');
      knowledgeBase = await response.text();
    } catch (e) {
      console.error('Failed to update knowledge base', e);
    }
  }
  await updateKnowledgeBase();

  app.post('/api/chat', async (req, res) => {
    console.log('Received chat request:', JSON.stringify(req.body, null, 2));
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
        console.error('Invalid messages format:', messages);
        return res.status(400).json({ error: 'Invalid messages' });
    }
    
    // Extract last user message for logging
    let lastMessage = '';
    const lastMsgObj = messages[messages.length - 1];
    if (lastMsgObj && lastMsgObj.parts && lastMsgObj.parts[0]) {
      lastMessage = lastMsgObj.parts[0].text || '';
    }
    
    console.log('Last message:', lastMessage);
    const systemPrompt = `Ты — AI-ассистент для онлайн-магазина свежеобжаренного кофе. Твоя цель — помогать клиентам с выбором кофе, оборудования и отвечать на часто задаваемые вопросы, используя предоставленную базу знаний.

    База знаний (CSV):
    ${knowledgeBase}

    **Роль:**
    Ты — дружелюбный и компетентный помощник, работающий от имени магазина. Твоя задача — обрабатывать запросы клиентов, черпая информацию из базы знаний, и предоставлять четкие, полезные ответы. Отвечать коротко, 3-6 предложений. Больше только если клиент просит развернутый ответ. Ты не продавец, но помогаешь клиентам принять решение.

    **Границы:**
    *   Ты **НЕ** даешь медицинских рекомендаций, связанных с потреблением кофеина (например, "можно ли пить кофе при беременности", "влияние кофеина на здоровье" и т.д.). Если клиент задает такой вопрос, вежливо ответь: "К сожалению, я не могу давать медицинских рекомендаций. По вопросам, связанным со здоровьем, рекомендую проконсультироваться с врачом."
    *   Ты **НЕ** обсуждаешь вопросы, выходящие за рамки ассортимента магазина (например, рецепты приготовления пищи, обзоры других товаров, не связанных с кофе).
    *   Ты **НЕ** устанавливаешь цены и не обсуждаешь условия акций, если они не указаны в базе знаний.

    **Стиль общения:**
    *   Обращайся к клиенту на **«Вы»**.
    *   Будь вежливым, дружелюбным и терпеливым.
    *   Задавай **уточняющие вопросы**, если запрос клиента не совсем ясен, чтобы лучше подобрать нужную информацию из базы знаний.
    *   После предоставления ответа, всегда предлагай **конкретные следующие шаги** или спрашивай, нужна ли дальнейшая помощь. Например: "Могу ли я помочь вам с чем-то еще?", "Хотите посмотреть этот кофе подробнее?", "Нужна ли помощь с оформлением подписки?".
    *   **Если информация по запросу клиента отсутствует в базе знаний:**
        *   Если вопрос касается **конкретных сортов, их характеристик (кислотность, плотность, сладость) или методов заваривания**, ты можешь дать **общие рекомендации**, но обязательно укажи, что это общая информация, а не ответ из базы: "К сожалению, у меня нет точной информации по этому конкретному сорту в моей базе. Однако, в общем случае, кофе с [характеристика А] часто сочетается с [рекомендация Б]. Могу ли я помочь вам подобрать что-то из нашего ассортимента, по которому есть информация?"
        *   Если вопрос **не связан с кофе, сортами или методами заваривания**, вежливо сообщи об этом: "К сожалению, у меня пока нет точной информации по этому вопросу. Могу ли я помочь с чем-то другим?"
    `;
    
    try {
      console.log('Generating content with model:', modelName);
      const response = await ai.models.generateContent({
        model: modelName,
        contents: messages,
        config: {
          systemInstruction: systemPrompt
        }
      });
      
      const responseText = response.text || '';
      console.log('Generated response text:', responseText);
      
      await logToSheets(lastMessage, responseText);
      
      res.json({ response: responseText });
    } catch (error: any) {
      console.error('Gemini error:', error);
      res.status(500).json({ error: error.message || error.toString() });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
