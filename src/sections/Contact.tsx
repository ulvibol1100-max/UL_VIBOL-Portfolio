import { AtSign, Briefcase, GitBranch, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import Section from '../components/Section';
import { contact } from '../data/profile';

const formspreeEndpoint = 'https://formspree.io/f/xaejvnlw';

const channels = [
  {
    name: 'Email',
    icon: AtSign,
    href: contact.email ? `mailto:${contact.email}` : '',
    value: contact.email,
  },
  {
    name: 'LinkedIn',
    icon: Briefcase,
    href: contact.linkedin,
    value: contact.linkedin,
  },
  {
    name: 'GitHub',
    icon: GitBranch,
    href: contact.github,
    value: contact.github,
  },
  {
    name: 'Telegram',
    icon: Send,
    href: contact.telegram,
    value: contact.telegram,
  },
];

export default function Contact() {
  const [status, setStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSending(true);
    setStatus('Sending...');

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || result?.ok === false) throw new Error('Submission failed');

      form.reset();
      setStatus(
        'Submission received by Formspree. If email is not arriving, confirm/verify the notification email in your Formspree form settings.',
      );
    } catch {
      setStatus('Could not send the message. Please try again or use one of the contact links.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Section
      id="contact"
      title="Have a Project or Technical Challenge?"
      intro="I'm always interested in connecting with people, discussing technology, learning new things, and exploring opportunities."
    >
      <div className="grid gap-10 border-t-2 border-black pt-6 lg:grid-cols-[.82fr_1.18fr]">
        <aside>
          <p className="max-w-sm text-xl font-semibold leading-snug">
            Available for IT support, technical troubleshooting, and project conversations.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {channels.map(({ name, icon: Icon, href, value }) => (
              <li key={name}>
                {href ? (
                  <a
                    href={href}
                    target={name === 'Email' ? undefined : '_blank'}
                    rel="noreferrer"
                    className="group flex items-center gap-4 border-2 border-black bg-panel p-4 transition-transform hover:-translate-y-1 hover:shadow-[5px_5px_0_#18181b]"
                  >
                    <span className="grid size-9 shrink-0 place-items-center border border-black bg-[#D9FF57] text-[#18181b]">
                      <Icon size={17} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[.14em]">
                        {name}
                      </span>
                      <span className="block truncate text-sm text-muted">{value}</span>
                    </span>
                    <span className="ml-auto text-lg" aria-hidden>
                      ↗
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 border-2 border-black p-4">
                    <span className="grid size-9 place-items-center border border-black">
                      <Icon size={17} />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[.14em]">
                        {name}
                      </span>
                      <span className="text-sm text-muted">Not added yet</span>
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </aside>
        <form onSubmit={handleSubmit} className="border-2 border-black bg-panel p-5 md:p-8">
          <input type="hidden" name="_subject" value="New portfolio contact message" />
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <h3 className="font-display text-3xl font-black">Send a message</h3>
            <span className="font-mono text-xs text-muted">CONTACT / 01</span>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold">
              Your name
              <input name="name" required autoComplete="name" className="field" />
            </label>
            <label className="block text-sm font-semibold">
              Your email
              <input name="email" type="email" required autoComplete="email" className="field" />
            </label>
          </div>
          <label className="mt-5 block text-sm font-semibold">
            Message
            <textarea name="message" required rows={7} className="field resize-y" />
          </label>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={isSending}
              className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={16} />
              {isSending ? 'Sending...' : 'Send message'}
            </button>
            <p role="status" className="max-w-md text-sm text-violet">
              {status}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
