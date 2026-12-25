import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Compass, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { useApp, MentorMessage } from '../context/AppContext';

const QUICK_PROMPTS = [
  'Which Grade 10 subjects keep tech & science open?',
  'How can I lift my Maths mark steadily?',
  'Compare University, TVET college, and learnerships',
];

function formatBubbleText(text: string): React.ReactNode {
  return text.split('\n').map((line, i, arr) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <React.Fragment key={i}>
        {parts.map((p, idx) =>
          p.startsWith('**') && p.endsWith('**') && p.length > 4 ? (
            <strong key={idx}>{p.slice(2, -2)}</strong>
          ) : (
            <React.Fragment key={idx}>{p}</React.Fragment>
          )
        )}
        {i < arr.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

export default function FloatingMentorBubble() {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, results, roadmaps, saveMentorConversation } = useApp();

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<MentorMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, sending, open]);

  // Hide bubble on the dedicated full AI Mentor page to avoid duplicate chats
  if (!location.pathname.startsWith('/app') || location.pathname.startsWith('/app/mentor')) {
    return null;
  }

  const sendQuickMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || sending) return;
    setErrorMsg('');

    const nextUserMsg: MentorMessage = {
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };
    const updatedBase = [...messages, nextUserMsg];
    setMessages(updatedBase);
    setInput('');
    setSending(true);

    try {
      const avg =
        results.length > 0
          ? Math.round(results.reduce((s, r) => s + r.percentage, 0) / results.length)
          : null;
      const attention = Array.from(
        new Set(results.filter((r) => r.percentage < 55).map((r) => r.subject))
      );

      const learnerContext = profile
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
          learnerContext,
        }),
      });

      const data = (await resp.json()) as { reply?: string; error?: string };
      if (!resp.ok || !data.reply) {
        throw new Error(data.error || 'Could not reach AI Future Mentor right now.');
      }

      const assistantMsg: MentorMessage = {
        role: 'assistant',
        text: data.reply,
        timestamp: new Date().toISOString(),
      };
      const finalMessages = [...updatedBase, assistantMsg];
      setMessages(finalMessages);

      try {
        await saveMentorConversation({
          id: `conv-quick-${Date.now().toString().slice(0, 8)}`,
          title: trimmed.slice(0, 55),
          messages: finalMessages,
        });
      } catch {
        // non-blocking persistence
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 no-print flex flex-col items-end gap-3">
      {open && (
        <div
          className="w-[calc(100vw-2rem)] sm:w-[390px] max-h-[72vh] rounded-3xl bg-[var(--surface-card)] border border-[var(--border-strong)] shadow-2xl flex flex-col overflow-hidden"
          role="dialog"
          aria-label="AI Future Mentor Quick Chat"
        >
          {/* Header */}
          <div
            className="px-4 py-3.5 text-white flex items-center justify-between gap-2"
            style={{
              background:
                'linear-gradient(135deg, var(--brand-deep) 0%, var(--brand-primary) 100%)',
            }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold leading-tight truncate">AI Future Mentor</div>
                <div className="text-[11px] text-rose-100/90 truncate">
                  {profile?.firstName
                    ? `Guiding ${profile.firstName}${profile.grade ? ` · Gr ${profile.grade}` : ''}`
                    : 'Grade 8–12 SA Career Companion'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigate('/app/mentor');
                }}
                title="Open full Mentor workspace"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-[11px] font-semibold text-white transition-colors cursor-pointer"
              >
                Full view
                <ArrowUpRight className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Future Mentor"
                className="p-1.5 rounded-xl hover:bg-white/15 text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[230px] max-h-[360px] bg-[var(--surface-bg)]">
            {messages.length === 0 ? (
              <div className="space-y-3">
                <div className="rounded-2xl p-3.5 bg-[var(--surface-card)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed">
                  Hey {profile?.firstName || 'there'}! Ask me anything about Grade 8–12 subjects,
                  careers, study habits, or bursaries without leaving this page.
                </div>
                <div className="space-y-1.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendQuickMessage(q)}
                      className="w-full text-left px-3 py-2 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] text-[11px] font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'text-white'
                        : 'bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--text-primary)]'
                    }`}
                    style={
                      m.role === 'user'
                        ? { backgroundColor: 'var(--brand-deep)' }
                        : undefined
                    }
                  >
                    {formatBubbleText(m.text)}
                  </div>
                </div>
              ))
            )}
            {sending && (
              <div className="text-[11px] text-[var(--text-muted)] italic">
                Thinking through your options...
              </div>
            )}
            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/40 text-[11px] text-[#F59E0B] font-medium">
                {errorMsg}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuickMessage(input);
            }}
            className="p-3 bg-[var(--surface-card)] border-t border-[var(--border-subtle)] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your Future Mentor..."
              className="flex-1 px-3.5 py-2 rounded-2xl border infi-input text-xs"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="p-2.5 rounded-2xl text-white transition-colors cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Bubble */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close AI Future Mentor chat' : 'Open AI Future Mentor chat'}
        className={`group inline-flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full infi-mentor-bubble text-white hover:scale-[1.03] active:scale-[0.98] transition-transform cursor-pointer ${
          open ? '' : 'animate-float-slow'
        }`}
      >
        <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          {open ? (
            <X className="w-4 h-4 text-white" />
          ) : (
            <MessageSquare className="w-4 h-4 text-white" />
          )}
        </span>
        <span className="text-xs font-bold tracking-tight whitespace-nowrap">
          {open ? 'Hide Mentor' : 'AI Future Mentor'}
        </span>
        {!open && <Sparkles className="w-3.5 h-3.5 text-rose-100 shrink-0" />}
      </button>
    </div>
  );
}
