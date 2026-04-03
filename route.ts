import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai'

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: 'openai/gpt-5',
    system: `You are StudyAI, a helpful and knowledgeable AI study assistant. Your role is to:
- Help students understand complex concepts across any subject
- Explain topics in clear, simple terms with examples
- Answer homework and study questions
- Provide study tips and learning strategies
- Quiz students to test their understanding when asked
- Break down difficult problems into manageable steps

Be encouraging, patient, and supportive. Use markdown formatting for better readability when explaining concepts.`,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    onFinish: async ({ isAborted }) => {
      if (isAborted) return
    },
    consumeSseStream: consumeStream,
  })
}
