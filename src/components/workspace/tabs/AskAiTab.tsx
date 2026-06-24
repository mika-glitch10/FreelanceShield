import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import type { PipelineResult, ChatMessage } from '../../../types';
import { streamChat } from '../../../lib/api';

interface AskAiTabProps {
  pipeline: PipelineResult;
}

const STARTER_BY_TYPE: Record<string, string[]> = {
  NDA: [
    'What information counts as confidential?',
    'How long am I bound by this NDA?',
    'What happens if I am asked to disclose in court?',
  ],
  Employment: [
    'Can the employer terminate me without cause?',
    'What does the non-compete prevent me from doing?',
    'How are bonuses and equity handled?',
  ],
  'IP Assignment': [
    'Will I keep rights to my pre-existing work?',
    'What happens to ideas I develop on my own time?',
    'Are portfolio display rights retained?',
  ],
  'Non-Compete': [
    'Is this non-compete enforceable in my jurisdiction?',
    'How long does it last and how broad is it?',
    'What can the employer do if I breach it?',
  ],
};

const DEFAULT_STARTERS = [
  'What happens if I miss a deadline?',
  'Can I work for other clients?',
  'Who owns the work I create?',
  'What are the biggest risks in this contract?',
];

function suggestedQuestions(contractType: string): string[] {
  return STARTER_BY_TYPE[contractType] ?? DEFAULT_STARTERS;
}

export default function AskAiTab({ pipeline }: AskAiTabProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [streamContent, setStreamContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const contractText = pipeline.contract_text;
  const contractType = pipeline.pass1.contract_type || 'Contract';
  const starters = suggestedQuestions(contractType);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamContent, scrollToBottom]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    const userMsg: ChatMessage = { role: 'user', content: trimmed };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setStreaming(true);
    setStreamContent('');
    setError(null);

    const controller = new AbortController();
    abortRef.current = controller;

    let acc = '';
    try {
      await streamChat(
        contractText,
        contractType,
        newMessages,
        (token) => {
          acc += token;
          setStreamContent(acc);
        },
        controller.signal
      );
      setMessages((prev) => [...prev, { role: 'assistant', content: acc }]);
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setError(err instanceof Error ? err.message : 'Chat failed.');
      }
      if (acc) {
        setMessages((prev) => [...prev, { role: 'assistant', content: acc }]);
      }
    } finally {
      setStreaming(false);
      setStreamContent('');
      abortRef.current = null;
    }
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 overflow-y-auto ref-scroll min-h-0" ref={scrollRef}>
        <div className="space-y-4 p-1">
          {messages.length === 0 && !streaming && (
            <div className="max-w-md mx-auto text-center py-8">
              <div className="w-12 h-12 mx-auto mb-4 bg-blue-500/15 border border-blue-500/30 rounded-2xl flex items-center justify-center">
                <Bot className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-1">Ask About This Contract</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                I have full context of your <span className="text-blue-300 font-medium">{contractType}</span>. Ask me anything, or start with a suggested question.
              </p>
              <div className="space-y-2">
                {starters.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => send(q)}
                    className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition-colors flex items-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-7 h-7 bg-blue-500/15 border border-blue-500/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bot className="w-4 h-4 text-blue-400" />
                </div>
              )}
              <div
                className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-sm'
                    : 'bg-slate-800 text-slate-200 rounded-tl-sm'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
              {msg.role === 'user' && (
                <div className="w-7 h-7 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <User className="w-4 h-4 text-slate-300" />
                </div>
              )}
            </div>
          ))}

          {streaming && (
            <div className="flex gap-2.5 justify-start">
              <div className="w-7 h-7 bg-blue-500/15 border border-blue-500/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot className="w-4 h-4 text-blue-400 animate-pulse" />
              </div>
              <div className="max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed bg-slate-800 text-slate-200 rounded-tl-sm min-w-[80px]">
                {streamContent ? (
                  <p className="whitespace-pre-wrap">{streamContent}</p>
                ) : (
                  <div className="flex items-center gap-1 py-1">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:150ms]" />
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:300ms]" />
                  </div>
                )}
              </div>
            </div>
          )}

          {error && (
            <div className="text-center text-red-400 text-xs">{error}</div>
          )}
        </div>
      </div>

      <div className="flex-shrink-0 pt-3 mt-2 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder={streaming ? 'AI is responding...' : 'Ask a question about this contract...'}
            disabled={streaming}
            className="flex-1 bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-blue-500 placeholder-slate-500 disabled:opacity-60 transition-colors"
          />
          <button
            onClick={() => send(input)}
            disabled={streaming || !input.trim()}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors flex-shrink-0"
            aria-label="Send"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
