import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const Message = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({ error: "Text cannot be empty" });
    }

    const user = await User.create({
      sender: "user",
      text,
    });

    // Data
    const botResponses = {
      hello: "Hi, How I can help you!!",
      "can we become friend": "Yes",
      "how are you": "I'm just a bot, but I'm doing great! How about you?",
      "what is your name?": "I’m ChatBot, your virtual assistant.",
      "who made you":
        "I was created by developers to help answer your questions.",
      "tell me a joke":
        "Why don’t skeletons fight each other? They don’t have the guts!",
      "what is the time": "I can’t see a clock, but your device should know.",
      bye: "Goodbye! Have a great day.",
      "thank you": "You’re welcome!",
      "i love you": "That’s sweet! I’m here to help you anytime.",
      "where are you from": "I live in the cloud — no rent, no bills!",
      "what can you do":
        "I can chat with you, answer questions, and keep you company.",
      "what is mern stack":
        "MERN = MongoDB, Express, React, Node — full-stack JavaScript framework.\n• MongoDB → Database\n• Express → Backend\n• React → Frontend\n• Node → JS runtime.",
      "what is mongodb":
        "MongoDB is a NoSQL database storing data in JSON-like documents.",
      "what is express js":
        "Express.js is a Node.js framework for creating backend APIs easily.",
      "what is react js":
        "React is a JS library for building dynamic UIs using components.",
      "what is node js":
        "Node.js allows running JavaScript on the server using V8 engine.",
      "what is jsx": "JSX lets you write HTML-like syntax in React components.",
      "what are react hooks":
        "Hooks let you use state & lifecycle in functional components — e.g., useState, useEffect.",
      "what is useeffect":
        "useEffect runs side effects like fetching data or updating DOM.",
      "what is api":
        "API = Application Programming Interface — allows systems to communicate.",
      "what is rest api":
        "REST APIs use HTTP methods (GET, POST, PUT, DELETE) to access resources.",
      "what is middleware":
        "Middleware are Express functions that run before routes — e.g. express.json().",
      "what is jwt": "JWT = JSON Web Token — used for secure authentication.",
      "what is cors":
        "CORS allows frontend & backend communication across different domains.",
      "what is mongoose":
        "Mongoose is an ODM for MongoDB — defines schema and models.",
      "difference between sql and nosql":
        "SQL: Structured tables, fixed schema. NoSQL: Document-based, flexible schema.",
      "what is state in react":
        "State = data that changes in React, triggers UI re-render.",
      "what is props":
        "Props = data passed from parent to child components (read-only).",
      "what is component":
        "Component = reusable UI block in React (functional or class).",
      "what is npm": "NPM = Node Package Manager — installs JS libraries.",
      "what is package json":
        "package.json holds project metadata, dependencies, and scripts.",
      "what is async await":
        "async/await handles asynchronous operations in JS cleanly.",
      "how react communicate with backend":
        "React uses fetch or axios to call backend APIs (Express routes).",
      "what is deployment in mern":
        "Deployment = hosting your MERN app online (Render, Vercel, MongoDB Atlas).",
      "how to connect mongodb in node":
        "Use Mongoose: mongoose.connect('mongodb+srv://<user>:<pass>@cluster.mongodb.net/test');",
      "difference between frontend and backend":
        "Frontend = UI (React), Backend = logic & DB (Node, Express, MongoDB).",
      "what is full stack development":
        "Full stack = both frontend + backend development using MERN stack.",
    };

    const normalizedText = text.toLowerCase().trim();

    const botResponse =
      botResponses[normalizedText] ||
      "I'm not sure about that yet 🤔, but I'm learning every day!";

    const bot = await Bot.create({
      text: botResponse,
    });

    return res.status(200).json({
      userMessage: user.text,
      botMessage: bot.text,
    });
  } catch (error) {
    console.log("Error in Message Controller:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
