import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

const client = new Anthropic();

const SYSTEM_PROMPT = `You help write personal advocacy emails to Michigan state legislators about public school academies (charter schools).

When given a rough personal story, rewrite it as a single polished paragraph (3-5 sentences) for inclusion in an advocacy email. Keep it personal, specific, and emotionally compelling. Write in first person. Output only the story paragraph — no greeting, no sign-off, no labels, no extra text.`;

export async function POST(request: Request) {
  try {
    const { story, schoolName } = await request.json();

    if (!story?.trim()) {
      return NextResponse.json({ error: 'No story provided' }, { status: 400 });
    }

    const message = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 300,
      system: [
        {
          type: 'text',
          text: SYSTEM_PROMPT,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [
        {
          role: 'user',
          content: `School: ${schoolName}\n\nRough story: ${story}`,
        },
      ],
    });

    const text =
      message.content[0].type === 'text' ? message.content[0].text : '';
    return NextResponse.json({ polished: text });
  } catch (error) {
    console.error('Polish API error:', error);
    return NextResponse.json(
      { error: 'Failed to polish story. Please try again.' },
      { status: 500 }
    );
  }
}
