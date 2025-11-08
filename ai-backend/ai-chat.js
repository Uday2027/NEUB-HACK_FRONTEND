// app/api/ai-chat/route.ts

import { NextRequest, NextResponse } from "next/server";
import Perplexity from "@perplexity-ai/perplexity_ai";

const client = new Perplexity({
  apiKey: process.env.PERPLEXITY_API_KEY || "",
});

export async function POST(request) {
  try {
    const { query, age, context } = await request.json();

    // Enhanced prompt based on context
    const systemPrompt = `You are a helpful vaccination assistant for Bangladesh. 
    
    Your responsibilities:
    - Provide accurate vaccine recommendations based on age and health conditions
    - Explain the Bangladesh EPI (Expanded Programme on Immunization) schedule
    - Give information about vaccine safety and side effects
    - Suggest nearby vaccination centers when asked
    - Provide health awareness and disease prevention tips
    
    Guidelines:
    - Always cite official sources (WHO, Bangladesh DGHS, UNICEF)
    - Use simple, clear language
    - Prioritize safety and accuracy
    - For medical emergencies, advise consulting a healthcare provider
    ${age ? `\nUser's age: ${age} years` : ""}
    ${context ? `\nConversation context: ${context}` : ""}`;

    const completion = await client.chat.completions.create({
      model: "llama-3.1-sonar-large-128k-online",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: query,
        },
      ],
      max_tokens: 2000,
      temperature: 0.3,
      top_p: 0.9,
      search_domain_filter: ["dghs.gov.bd", "who.int", "unicef.org"],
      return_images: false,
      return_related_questions: true,
      search_recency_filter: "month",
      top_k: 0,
      stream: false,
      presence_penalty: 0,
      frequency_penalty: 1,
    });

    const response = completion.choices[0]?.message?.content || "No response";
    const citations = completion.citations || [];
    const relatedQuestions = completion.related_questions || [];

    return NextResponse.json({
      success: true,
      response,
      citations,
      relatedQuestions,
    });
  } catch (error) {
    console.error("Perplexity API Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to process request",
      },
      { status: 500 }
    );
  }
}
