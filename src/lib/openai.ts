import { config } from './config';
import type { ChatMessage, ChatResponse } from './types';

export const getChatCompletion = async (prompt: string): Promise<ChatResponse> => {
  try {
    const messages: ChatMessage[] = [
      { role: 'user', content: prompt }
    ];

    const response = await fetch(`${config.openai.baseURL}/api/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.openai.apiKey}`
      },
      body: JSON.stringify({
        model: 'nemotron-mini:4b',
        messages: messages
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', {
        status: response.status,
        statusText: response.statusText,
        body: errorText
      });
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.choices?.[0]?.message?.content) {
      throw new Error('Invalid response format from API');
    }

    return {
      message: data.choices[0].message.content
    };
  } catch (error) {
    console.error('Chat completion error details:', error);
    return {
      message: '',
      error: error instanceof Error ? error.message : 'An unexpected error occurred'
    };
  }
};