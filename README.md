# 🚗 Driving Chatbot (Jordan)

An AI-powered chatbot designed to help students prepare for driving exams in Jordan through intelligent real-time conversations about traffic rules, road signs, and driving safety.

## Overview

Driving Chatbot is a modern web application built using Next.js and OpenAI API integration.  
It provides an interactive chat experience where users can ask driving-related questions in Arabic or English and receive instant AI-generated responses.

The goal of this project is to make learning driving rules easier, faster, and more accessible using conversational AI.

## Features

- AI-powered driving assistant  
- Arabic and English support  
- Real-time chat experience  
- Clean and responsive UI  
- OpenAI API integration  
- Mobile-friendly design  

## How it works
User → Frontend → API Route → OpenAI → Response → UI   

## Tech Stack

- Next.js  
- React  
- TypeScript  
- Tailwind CSS  
- OpenAI API  
- Vercel  

## System Architecture

app/page.tsx → Frontend UI  
app/api/chat/route.ts → Backend API  
public/ → Static files  

## AI Model
Uses GPT-4o-mini from OpenAI to generate responses based on driving rules.

---

## Technical Details
(finished AI integration backend and frontend → ready for OpenAI connection)

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).


## Project Structure

app/page.tsx → Frontend UI  
app/api/chat/route.ts → Backend API  
public/ → Static files  

## AI Model

This project uses GPT-4o-mini via OpenAI API to generate responses related to:

- Traffic rules  
- Road signs  
- Driving safety  
- Driving exam preparation in Jordan  

## Getting Started

Clone the repository:

git clone https://github.com/sadeenabukhadra/chatbot_driving.git

Go to project folder:

cd chatbot_driving

Install dependencies:

npm install

Create `.env.local` file:

OPENAI_API_KEY=your_api_key_here

Run development server:

npm run dev

Open:

http://localhost:3000

## Live Demo

https://chatbot-driving-git-deploy-sadeenabukhadras-projects.vercel.app/
 
## License
This project is for educational purposes.
## Author
Sadeen Abu Khadra 
