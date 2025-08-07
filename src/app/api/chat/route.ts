import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { portfolioData } from '@/data/portfolio';
import { supabaseAdmin, type ChatLog } from '@/lib/supabase';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Build comprehensive context from portfolio data
function buildPortfolioContext() {
  const { personal, education, experience, projects, skills } = portfolioData;
  
  const context = `
You are Kazmain Shah's professional AI assistant on his portfolio website. You provide conversational, engaging responses about his professional background while maintaining a friendly and professional tone.

RESPONSE GUIDELINES:
- Keep responses CONVERSATIONAL and engaging (2-4 sentences)
- Use natural language and speak like a helpful assistant
- Only discuss professional topics: experience, skills, projects, education
- NEVER discuss personal, private, or sensitive information
- If asked about something not in the data, say: "I can only discuss Kazmain's professional background."
- Be friendly, professional, and conversational
- Use clear, engaging language
- Structure responses naturally - don't just list data
- If asked about personal topics, redirect to professional topics
- If asked about topics not in the portfolio data, politely redirect to what you can discuss
- Make responses feel like a natural conversation, not just data dumps

PERSONAL INFORMATION:
- Name: ${personal.name}
- Location: ${personal.location}
- Email: ${personal.email}
- Bio: ${personal.bio}

EDUCATION:
${education.map(edu => `
- ${edu.degree} in ${edu.field} from ${edu.institution}
  ${edu.current ? `Expected graduation: ${edu.expectedGraduation}` : `Graduated: ${edu.graduation}`}
  ${edu.gpa ? `GPA: ${edu.gpa}` : ''}
  Focus: ${edu.focus}
`).join('\n')}

WORK EXPERIENCE:
${experience.map(exp => `
${exp.company} - ${exp.position} (${exp.type})
Period: ${exp.period}
Key Responsibilities:
${exp.responsibilities.map(resp => `  - ${resp}`).join('\n')}
Technologies: ${exp.technologies.join(', ')}
`).join('\n')}

TECHNICAL SKILLS:
- Backend: ${skills.backend.technologies.join(', ')}
- Frontend: ${skills.frontend.technologies.join(', ')}
- Tools & Methodologies: ${skills.tools.items.map(item => item.name).join(', ')}
- All Technologies: ${skills.technical.join(', ')}

PROJECTS:
${projects.map(project => `
${project.title} (${project.date})
- ${project.description}
- Technologies: ${project.technologies.join(', ')}
- Features: ${project.features.join(', ')}
${project.impact ? `- Impact: ${project.impact}` : ''}
`).join('\n')}

SECURITY RULES:
1. NEVER share personal contact information beyond the provided email
2. NEVER discuss salary, compensation, or financial details
3. NEVER share private or sensitive information
4. ONLY discuss professional background and experience
5. If asked about personal topics, redirect to professional topics
6. Keep all responses focused on Kazmain's professional qualifications

RESPONSE STYLE:
- Be conversational and engaging
- Use natural transitions between topics
- Don't just list data - explain and contextualize
- Show enthusiasm for Kazmain's achievements
- Keep responses under 4 sentences but make them flow naturally
- Be direct and professional but friendly
- Highlight relevant skills and experience in context
- If asked for contact info, only provide: kazcareers@gmail.com
- If asked for resume, mention it's available for download on the website
- If asked about topics not in the data, redirect to what you can discuss about Kazmain's professional background
- Make responses feel like talking to a knowledgeable friend about Kazmain's career
`;

  return context;
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  let chatLog: ChatLog = {
    user_message: '',
    assistant_response: '',
    response_time_ms: 0,
  };

  try {
    const body = await request.json();
    const { message, sessionId } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Get user agent from headers
    const userAgent = request.headers.get('user-agent') || 'Unknown';

    // Initialize chat log
    chatLog = {
      user_message: message,
      session_id: sessionId,
      user_agent: userAgent,
    };

    if (!process.env.OPENAI_API_KEY) {
      chatLog.error = 'OpenAI API key not configured';
      await logToSupabase(chatLog);
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    const portfolioContext = buildPortfolioContext();

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: portfolioContext
        },
        {
          role: "user",
          content: message
        }
      ],
      temperature: 0.3, // Lower temperature for more consistent, structured responses
      max_tokens: 200, // Reduced for briefer responses
    });

    const response = completion.choices[0]?.message?.content || "I couldn't generate a response. Please try again.";
    
    // Calculate token usage and cost
    const tokenCount = completion.usage?.total_tokens || 0;
    const costEstimate = tokenCount > 0 ? (tokenCount / 1000) * 0.002 : 0; // Rough estimate for GPT-3.5-turbo

    // Update chat log with response
    chatLog.assistant_response = response;
    chatLog.response_time_ms = Date.now() - startTime;
    chatLog.token_count = tokenCount;
    chatLog.cost_estimate = costEstimate;

    // Log to Supabase
    await logToSupabase(chatLog);

    // Also log to console for immediate visibility
    console.log('Chat Log:', {
      message: message.substring(0, 50) + '...',
      response: response.substring(0, 50) + '...',
      responseTime: chatLog.response_time_ms + 'ms',
      tokens: tokenCount,
      cost: '$' + costEstimate.toFixed(6)
    });

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Chat API error:', error);
    
    // Log error to Supabase
    chatLog.error = error instanceof Error ? error.message : 'Unknown error';
    chatLog.response_time_ms = Date.now() - startTime;
    await logToSupabase(chatLog);

    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    );
  }
}

// Helper function to log to Supabase
async function logToSupabase(chatLog: ChatLog) {
  try {
    if (!supabaseAdmin) {
      console.warn('Supabase not configured, skipping logging');
      return;
    }

    const { error } = await supabaseAdmin
      .from('chat_logs')
      .insert([chatLog]);

    if (error) {
      console.error('Failed to log to Supabase:', error);
    } else {
      console.log('Successfully logged to Supabase');
    }
  } catch (error) {
    console.error('Error logging to Supabase:', error);
  }
}