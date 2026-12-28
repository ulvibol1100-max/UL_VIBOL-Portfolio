import { AtSign, Briefcase, GitBranch, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import Section from '../components/Section';
import { contact } from '../data/profile';

const channels = [
  { name: 'Email', icon: AtSign, href: contact.email && `mailto:${contact.email}`, show: contact.email },
  { name: 'LinkedIn', icon: Briefcase, href: contact.linkedin, show: contact.linkedin },
  { name: 'GitHub', icon: GitBranch, href: contact.github, show: contact.github },
  { name: 'Telegram', icon: Send, href: contact.telegram, show: contact.telegram },
];

export default function Contact() {
  const [status, setStatus] = useState('');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get('message')}\n\nFrom: ${d.get('name')} (${d.get('email')})`;
    if (contact.email) {
      location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Portfolio message from ${d.get('name')}`)}&body=${encodeURIComponent(body)}`;
      setStatus('Your email app should open with the message ready to send.');
      return;
    }
    try { await navigator.clipboard.writeText(body); setStatus('Message copied. No email address has been added to this site yet, so paste it into a chat or email to Vibol.'); }
    catch { setStatus('Could not copy. Please select your message and copy it yourself.'); }
  };
  return (
    <Section id="contact" title="Have a Project or Technical Challenge?" intro="I'm always interested in connecting with people, discussing technology, learning new things, and exploring opportunities.">
      <div className="grid gap-10 border-t-2 border-black pt-6 lg:grid-cols-[.82fr_1.18fr]">
        <aside>
          <p className="max-w-sm text-xl font-semibold leading-snug">Available for IT support, technical troubleshooting, and project conversations.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {channels.map(({ name, icon: Icon, href, show }) => (
              <li key={name}>
                {href ? (
                  <a href={href} target={name === 'Email' ? undefined : '_blank'} rel="noreferrer" className="group flex items-center gap-4 border-2 border-black bg-panel p-4 transition-transform hover:-translate-y-1 hover:shadow-[5px_5px_0_#18181b]">
                    <span className="grid size-9 shrink-0 place-items-center border border-black bg-[#D9FF57] text-[#18181b]"><Icon size={17} /></span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[.14em]">{name}</span>
                      <span className="block truncate text-sm text-muted">{show}</span>
                    </span>
                    <span className="ml-auto text-lg" aria-hidden>↗</span>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 border-2 border-black p-4">
                    <span className="grid size-9 place-items-center border border-black"><Icon size={17} /></span>
                    <span><span className="block text-xs font-bold uppercase tracking-[.14em]">{name}</span><span className="text-sm text-muted">Not added yet</span></span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </aside>
        <form onSubmit={submit} className="border-2 border-black bg-panel p-5 md:p-8">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <h3 className="font-display text-3xl font-black">Send a message</h3>
            <span className="font-mono text-xs text-muted">CONTACT / 01</span>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold">Your name<input name="name" required autoComplete="name" className="field" /></label>
            <label className="block text-sm font-semibold">Your email<input name="email" type="email" required autoComplete="email" className="field" /></label>
          </div>
          <label className="mt-5 block text-sm font-semibold">Message<textarea name="message" required rows={7} className="field resize-y" /></label>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button className="btn btn-primary"><Send size={16} />{contact.email ? 'Send message' : 'Copy message'}</button>
            <p role="status" className="text-sm text-violet">{status}</p>
          </div>
        </form>
      </div>
    </Section>
  );
}
