import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(req: Request) {
  try {
    const { messages = [] } = await req.json();

    const lastMessage = messages[messages.length - 1]?.content || "";

    const isArabic = /[\u0600-\u06FF]/.test(lastMessage);

    const systemPrompt = isArabic
      ? `
أنت مساعد امتحان سواقة في الأردن.

- جاوب فقط بالعربي
- إجابات قصيرة وواضحة
- ركز على إشارات المرور والقوانين
`
      : `
You are a Jordan driving exam assistant.

- Reply ONLY in English
- Keep answers short and simple
- Focus on traffic rules and signs
`;

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
    });

    return Response.json({
      reply: response.choices[0].message.content,
    });

  } catch (error: any) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}