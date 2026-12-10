import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertTriangle, MessageSquare, Plus, RefreshCw, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { useApp, MentorConversationItem, MentorMessage } from '../context/AppContext';

const STARTER_QUESTIONS = [
  'Which Grade 10 FET subjects keep Software Development and Engineering open?',
  'How can I raise a tricky subject like Physical Sciences or Maths steadily?',
  'What is the difference between a University degree, a TVET college, and a learnership?',
  'How should I prepare early for NSFAS or bursary applications?',
];

function renderFormattedText(text: string): React.ReactNode {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return (
      <React.Fragment key={lineIdx}>
        {parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return <strong key={partIdx}>{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
            return <em key={partIdx}>{part.slice(1, -1)}</em>;
          }
          return <React.Fragment key={partIdx}>{part}</React.Fragment>;
        })}
        {lineIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

export default function MentorPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'chat';

  const {
    profile,
    results,
    roadmaps,
    mentorConversations,
    saveMentorConversation,
  } = useApp();

  const [shareContext, setShareContext] = useState(true);
  const [aiStatusMode, setAiStatusMode] = useState<'unknown' | 'ai' | 'demo' | 'fallback'>('unknown');
  const [statusNotice, setStatusNotice] = useState('');
  const [activeConvId, setActiveConvId] = useState<string>(
    mentorConversations[0]?.id || `conv-${Date.now()}`
  );
  const [messages, setMessages] = useState<MentorMessage[]>(
    mentorConversations[0]?.messages || []
  );
  const [userStartedChat, setUserStartedChat] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((d) => {
        if (!d.aiConfigured) {
          setAiStatusMode('demo');
          setStatusNotice(
            'Live Gemini AI key is not configured on this server — structured InfiPaths curriculum guidance is active.'
          );
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!userStartedChat && messages.length === 0 && mentorConversations.length > 0) {
      setActiveConvId(mentorConversations[0].id);
      setMessages(mentorConversations[0].messages);
    }
  }, [mentorConversations, messages.length, userStartedChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const handleSelectConversation = (conv: MentorConversationItem) => {
    setUserStartedChat(true);
    setActiveConvId(conv.id);
    setMessages(conv.messages);
    setErrorMsg('');
    setSearchParams({});
  };

  const handleNewChat = () => {
    setUserStartedChat(true);
    setActiveConvId(`conv-${Date.now()}`);
    setMessages([]);
    setErrorMsg('');
    setStatusNotice('');
    setSearchParams({});
  };

  const sendMessage = async (textToSend: string, options?: { replaceLastAssistant?: boolean }) => {
    const trimmed = textToSend.trim();
    if (!trimmed || sending) return;
    setUserStartedChat(true);
    setErrorMsg('');

    const baseMessages = options?.replaceLastAssistant
      ? messages.slice(0, messages[messages.length - 1]?.role === 'assistant' ? -1 : messages.length)
      : [...messages, { role: 'user' as const, text: trimmed, timestamp: new Date().toISOString() }];

    setMessages(baseMessages);
    if (!options?.replaceLastAssistant) {
      setInput('');
    }
    setSending(true);

    try {
      const avg =
        results.length > 0
          ? Math.round(results.reduce((s, r) => s + r.percentage, 0) / results.length)
          : null;
      const attention = Array.from(
        new Set(results.filter((r) => r.percentage < 55).map((r) => r.subject))
      );

      const learnerContext =
        shareContext && profile
          ? {
              firstName: profile.firstName,
              grade: profile.grade,
              province: profile.province,
              subjects: profile.subjects,
              interests: profile.interests,
              careerInterests: profile.careerInterests,
              roadmapGoal: roadmaps[0]?.careerGoal || '',
              averageMark: avg,
              subjectsNeedingAttention: attention,
            }
          : undefined;

      const resp = await fetch('/api/mentor/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          history: baseMessages.slice(0, -1).map((m) => ({ role: m.role, text: m.text })),
          learnerContext,
        }),
      });

      const rawBody = await resp.text();
      let data: { mode?: string; reply?: string; error?: string; notice?: string } = {};
      try {
        data = JSON.parse(rawBody);
      } catch {
        throw new Error('Unexpected response from AI Future Mentor server. Please try again.');
      }

      if (!resp.ok || !data.reply) {
        throw new Error(data.error || 'Could not reach AI Future Mentor.');
      }

      if (data.mode === 'demo' || data.mode === 'ai' || data.mode === 'fallback') {
        setAiStatusMode(data.mode);
        setStatusNotice(data.notice || '');
      }

      const assistantMsg: MentorMessage = {
        role: 'assistant',
        text: data.reply,
        timestamp: new Date().toISOString(),
      };
      const updatedMsgs = [...baseMessages, assistantMsg];
      setMessages(updatedMsgs);

      try {
        await saveMentorConversation({
          id: activeConvId,
          title: (updatedMsgs.find((m) => m.role === 'user')?.text || trimmed).slice(0, 60),
          messages: updatedMsgs,
        });
      } catch {
        // non-blocking persistence
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSending(false);
    }
  };

  const lastUserQuestion = [...messages].reverse().find((m) => m.role === 'user')?.text || '';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[var(--brand-primary)]" />
            AI Future Mentor
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Ask about South African subjects, study habits, universities, TVET colleges, and career
            next steps.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[var(--surface-pill)] rounded-2xl">
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                tab !== 'history'
                  ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              Ask a Question
            </button>
            <button
              type="button"
              onClick={() => setSearchParams({ tab: 'history' })}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                tab === 'history'
                  ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              My Guidance History ({mentorConversations.length})
            </button>
          </div>
          <button
            type="button"
            onClick={handleNewChat}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--brand-primary)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> New Topic
          </button>
        </div>
      </div>

      {(aiStatusMode === 'demo' || aiStatusMode === 'fallback') && statusNotice && (
        <div className="p-3.5 rounded-2xl bg-[var(--surface-tint)] border border-[var(--border-tint)] text-xs text-[var(--brand-ink)] flex flex-wrap items-center justify-between gap-3">
          <span>{statusNotice}</span>
          {aiStatusMode === 'fallback' && lastUserQuestion && (
            <button
              type="button"
              disabled={sending}
              onClick={() => void sendMessage(lastUserQuestion, { replaceLastAssistant: true })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-tint)] text-[var(--brand-ink)] font-semibold hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-3 h-3" />
              Retry Live AI
            </button>
          )}
        </div>
      )}

      {tab === 'history' ? (
        <div className="space-y-3 animate-pop-in">
          {mentorConversations.length === 0 ? (
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center text-xs text-[var(--text-secondary)]">
              <MessageSquare className="w-8 h-8 text-[var(--brand-primary)] mx-auto mb-2 animate-float-slow" />
              Your saved mentor conversations will appear here.
            </div>
          ) : (
            mentorConversations.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                style={{ animationDelay: `${idx * 45}ms` }}
                onClick={() => handleSelectConversation(c)}
                className="group animate-pop-in w-full text-left bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] rounded-3xl p-4 flex items-center justify-between gap-4 cursor-pointer infi-card-lift"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-2xl infi-mentor-bubble text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 group-hover-wiggle" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                      {c.title}
                    </div>
                    <div className="inline-flex items-center px-2 py-0.5 rounded-full bg-[var(--surface-tint)] text-[11px] font-semibold text-[var(--brand-ink)] mt-1">
                      {c.messages.length} messages
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-[var(--brand-primary)] shrink-0 group-hover:translate-x-0.5 transition-transform">
                  Resume →
                </span>
              </button>
            ))
          )}
        </div>
      ) : (
        <div className="animate-pop-in bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl flex flex-col min-h-[520px] overflow-hidden shadow-xs">
          <div className="px-5 py-3 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs bg-gradient-to-r from-[var(--surface-tint)] via-[var(--surface-subtle)] to-[var(--surface-subtle)]">
            <label className="flex items-center gap-2 text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={shareContext}
                onChange={(e) => setShareContext(e.target.checked)}
                className="accent-[var(--brand-primary)]"
              />
              <span>
                Permit mentor to tailor advice to my Grade {profile?.grade || '8–12'} profile &amp; goals
              </span>
            </label>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
              Mentor advises—you decide
            </span>
          </div>

          <div className="flex-1 p-5 space-y-4 overflow-y-auto max-h-[460px]">
            {messages.length === 0 ? (
              <div className="space-y-4 py-3">
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-[var(--surface-tint)] to-amber-50/70 dark:to-[#281A10] border border-[var(--border-tint)]">
                  <div className="w-11 h-11 rounded-2xl infi-mentor-bubble text-white flex items-center justify-center shrink-0 animate-float">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    <strong className="text-[var(--text-primary)]">
                      Hi {profile?.firstName || 'there'}!
                    </strong>{' '}
                    Pick a starter question below or ask me anything about South African subjects,
                    study habits, TVET colleges, universities, or Plan B routes.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {STARTER_QUESTIONS.map((q, idx) => (
                    <button
                      key={q}
                      type="button"
                      style={{ animationDelay: `${idx * 50}ms` }}
                      onClick={() => void sendMessage(q)}
                      className="group animate-pop-in p-3.5 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] hover:bg-[var(--surface-tint)] text-left text-xs font-medium text-[var(--text-primary)] transition-all cursor-pointer active:scale-95 flex items-start gap-2.5 infi-card-lift"
                    >
                      <Sparkles className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5 group-hover-wiggle" />
                      <span>{q}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`animate-pop-in flex items-end gap-2 ${
                    m.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {m.role === 'assistant' && (
                    <span className="w-7 h-7 rounded-xl infi-mentor-bubble text-white flex items-center justify-center shrink-0 mb-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                    </span>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'text-white infi-mentor-bubble shadow-xs'
                        : 'bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    {renderFormattedText(m.text)}
                  </div>
                </div>
              ))
            )}
            {sending && (
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="w-7 h-7 rounded-xl infi-mentor-bubble text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                </span>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] animate-bounce"
                    style={{ animationDelay: '300ms' }}
                  />
                  <span className="ml-1 font-medium text-[var(--text-secondary)]">
                    Thinking through your options...
                  </span>
                </div>
              </div>
            )}
            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-xs text-[#B45309] dark:text-[#FBBF24] flex items-center gap-2 font-medium"
              >
                <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="p-4 border-t border-[var(--border-subtle)] flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Grade 10 subjects, study habits, TVET vs University, or careers..."
              className="flex-1 px-4 py-2.5 rounded-2xl border infi-input text-xs"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl infi-mentor-bubble text-white text-xs font-semibold cursor-pointer disabled:opacity-50 active:scale-95 transition-transform"
            >
              <Send className="w-3.5 h-3.5" />
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
