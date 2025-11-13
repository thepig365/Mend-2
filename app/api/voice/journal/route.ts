import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const EMOTION_CHOICES = [
  'disappointment',
  'regret',
  'anxiety',
  'fear',
  'loneliness',
  'sadness',
  'envy',
  'resentment',
  'guilt',
  'shame',
  'anger',
  'betrayal',
  'grief',
  'despair',
];

const VOCAL_CUE_CHOICES = [
  'trembling_voice',
  'sobbing',
  'crying',
  'tearful',
  'quiet',
  'raised_voice',
  'yelling',
  'bitterness',
  'despair_wail',
  'howl',
  'shaky_breath',
  'whispered',
];

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: 'OPENAI_API_KEY is not configured.' },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const audio = formData.get('audio');

    if (!(audio instanceof Blob)) {
      return NextResponse.json({ error: 'Audio file is required.' }, { status: 400 });
    }

    const transcriptionData = new FormData();
    transcriptionData.append('file', audio, 'journal.webm');
    transcriptionData.append('model', 'whisper-1');
    transcriptionData.append('response_format', 'json');

    const transcriptionResponse = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: transcriptionData,
    });

    if (!transcriptionResponse.ok) {
      const errorText = await transcriptionResponse.text();
      console.error('OpenAI transcription error:', errorText);
      return NextResponse.json(
        { error: 'Voice transcription failed. Please try again.' },
        { status: 502 }
      );
    }

    const transcription = await transcriptionResponse.json();
    const transcript = transcription.text || transcription.transcript;

    if (!transcript) {
      return NextResponse.json(
        { error: 'Transcription completed but no text was returned.' },
        { status: 502 }
      );
    }

    let analysis: any = null;
    try {
      const analysisPrompt = `You are an empathetic vocal analyst. A user has shared the following spoken journal entry. Analyse the transcript and report:
- primary_emotion: choose ONE from ${EMOTION_CHOICES.join(', ')}. If none fits, use null.
- intensity: a number between 0 and 1 representing how strongly the emotion was expressed.
- vocal_cues: array of cues from ${VOCAL_CUE_CHOICES.join(', ')} that best describe the voice (use empty array if none apply).
- summary: max 25 words describing what you heard (tone, notable sounds like crying, yelling, trembling, howling).

Return ONLY valid JSON with keys primary_emotion, intensity, vocal_cues, summary.

Transcript:
"""
${transcript}
"""`;

      const analysisResponse = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a precise emotional analyst. Always respond with strict JSON and never add commentary.',
            },
            {
              role: 'user',
              content: analysisPrompt,
            },
          ],
          temperature: 0.3,
        }),
      });

      if (analysisResponse.ok) {
        const completion = await analysisResponse.json();
        const content = completion.choices?.[0]?.message?.content?.trim();
        if (content) {
          const jsonStart = content.indexOf('{');
          const jsonEnd = content.lastIndexOf('}');
          if (jsonStart !== -1 && jsonEnd !== -1) {
            const jsonStr = content.slice(jsonStart, jsonEnd + 1);
            analysis = JSON.parse(jsonStr);
          }
        }
      } else {
        const errorText = await analysisResponse.text();
        console.warn('OpenAI analysis error:', errorText);
      }
    } catch (analysisError) {
      console.warn('Tone analysis failed:', analysisError);
    }

    return NextResponse.json({ transcript: transcript.trim(), analysis });
  } catch (error) {
    console.error('Voice journaling error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing audio.' },
      { status: 500 }
    );
  }
}
