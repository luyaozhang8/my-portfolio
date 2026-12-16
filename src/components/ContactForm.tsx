import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { PROFILE } from '../content';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Message form in the contact section.
 * With PROFILE.contactFormKey set, messages go to the inbox via Web3Forms;
 * without it, Send opens the visitor's email app with everything filled in.
 */
export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false); // honeypot: hidden from people, bots tick it
  const [status, setStatus] = useState<Status>('idle');

  const key = PROFILE.contactFormKey;
  const subject = `Portfolio message from ${name.trim() || 'a visitor'}`;

  const mailto = () =>
    `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message.trim()}\n\n— ${name.trim()}${email.trim() ? ` <${email.trim()}>` : ''}`)}`;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (botcheck) return;
    if (!key) {
      window.location.href = mailto();
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject,
          from_name: 'Portfolio contact form',
          name: name.trim(),
          email: email.trim(),
          replyto: email.trim(),
          message: message.trim(),
          botcheck: false,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || String(res.status));
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      console.error('contact form', err);
      setStatus('error');
    }
  };

  const field =
    'w-full bg-zinc-800/60 border border-zinc-700 rounded-sm px-4 py-3 text-base font-light text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400 transition-colors';

  if (status === 'sent') {
    return (
      <div className="max-w-2xl mx-auto mb-20 p-10 border border-emerald-500/40 bg-emerald-500/5 rounded-sm" role="status">
        <CheckCircle2 className="mx-auto mb-4 text-emerald-400" size={36} />
        <p className="text-xl font-light text-zinc-200">Thank you — your message is on its way. I'll reply by email soon.</p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 text-xs font-bold tracking-widest uppercase text-zinc-400 hover:text-white">
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="max-w-2xl mx-auto mb-20 text-left grid gap-4" aria-label="Send me a message">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block mb-2 text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-500">Name</span>
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} autoComplete="name" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="block mb-2 text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-500">Email</span>
          <input className={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={200} autoComplete="email" placeholder="So I can reply" />
        </label>
      </div>
      <label className="block">
        <span className="block mb-2 text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-500">Message</span>
        <textarea className={`${field} min-h-[160px] resize-y`} value={message} onChange={(e) => setMessage(e.target.value)} required maxLength={5000} placeholder="Hi Luyao, …" />
      </label>
      {/* 防机器人：对人隐藏的复选框 */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" checked={botcheck} onChange={(e) => setBotcheck(e.target.checked)} aria-hidden="true" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
        <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
          {key
            ? 'Your message goes straight to my inbox. Your email is only used to reply.'
            : 'Send opens your email app with the message filled in.'}
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-emerald-500 text-zinc-900 text-sm font-bold tracking-widest uppercase rounded-sm hover:bg-emerald-400 disabled:opacity-60 transition-colors"
        >
          {status === 'sending' ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
      {status === 'error' && (
        <p className="text-sm text-red-300" role="alert">
          Sorry, the message could not be sent. Please try again, or <a className="underline" href={mailto()}>email me directly</a>.
        </p>
      )}
    </form>
  );
}
