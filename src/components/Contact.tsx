import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Check, CheckCircle2, LoaderCircle, Mail, Send } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { SiUpwork, SiWhatsapp } from 'react-icons/si';

const FORM_ENDPOINT = '';
const CONTACT_EMAIL = 'kenil.mangukiya.work@gmail.com';
const WHATSAPP_URL = 'https://wa.me/919904665554';
const UPWORK_URL = 'https://www.upwork.com/freelancers/kenilmangukiya';
const LINKEDIN_URL = 'https://www.linkedin.com/in/kenil-mangukiya-579a40363/';

type FormFields = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website: string;
};

type FieldErrors = Partial<Record<'name' | 'email', string>>;

const initialFormFields: FormFields = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  website: '',
};

const contactLinks = [
  {
    label: 'Email',
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
  },
  {
    label: 'WhatsApp',
    href: WHATSAPP_URL,
    icon: SiWhatsapp,
  },
  {
    label: 'Upwork',
    href: UPWORK_URL,
    icon: SiUpwork,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: LINKEDIN_URL,
    icon: FaLinkedin,
    external: true,
  },
].filter((link) => link.href);

const fieldClassName =
  'w-full rounded-lg border border-[#1F2937] bg-[#111827] px-4 py-3 text-[#F1F5F9] outline-none transition-colors placeholder:text-[#64748B] focus:border-[rgba(34,211,238,0.6)] focus:ring-2 focus:ring-[#22D3EE]/20';

const Contact = () => {
  const [formFields, setFormFields] = useState(initialFormFields);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>(
    'idle',
  );
  const submittingRef = useRef(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormFields((current) => ({ ...current, [name]: value }));

    if (name === 'name' || name === 'email') {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }

    if (submitStatus === 'error') setSubmitStatus('idle');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors: FieldErrors = {};
    if (!formFields.name.trim()) nextErrors.name = 'Name is required';
    if (!formFields.email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formFields.email.trim())) {
      nextErrors.email = 'Please enter a valid email';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      if (formFields.website) {
        setSubmitStatus('success');
        return;
      }

      const { name, email, phone, service, message } = formFields;
      const payload = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        service,
        message: message.trim(),
        source: 'website',
      };

      if (FORM_ENDPOINT) {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`Form submission failed with status ${response.status}`);
        }
      } else if (import.meta.env.DEV) {
        console.info('Booking request:', payload);
      }

      setSubmitStatus('success');
      setFormFields(initialFormFields);
    } catch (error) {
      console.error('Unable to submit booking request:', error);
      setSubmitStatus('error');
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      className="scroll-mt-24 bg-[#0A0E1A] py-16 lg:py-24"
      aria-labelledby="booking-heading"
    >
      <div className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <h2
            id="booking-heading"
            className="text-balance text-[36px] font-bold text-[#F1F5F9] md:text-[48px]"
          >
            Let's build your lead system
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-[18px] text-[#94A3B8]">
            Tell me about your business and what you want to fix.&nbsp;I'll reply
            with a clear plan and we'll set up a free strategy call.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 md:grid-cols-5">
          <aside className="order-2 md:order-1 md:col-span-2">
            <h3 className="text-xl font-semibold text-[#F1F5F9]">
              What happens next
            </h3>
            <ol className="mt-5 space-y-5">
              {[
                'You send a message with a few details about your business',
                'We book a free call to go through your current setup and goals',
                'You get a clear recommendation and next steps',
              ].map((step, index) => (
                <li
                  key={step}
                  className={`relative flex items-start gap-3 ${
                    index < 2
                      ? "before:absolute before:left-[15px] before:top-8 before:bottom-[-20px] before:z-0 before:w-0.5 before:bg-[rgba(34,211,238,0.25)] before:content-['']"
                      : ''
                  }`}
                >
                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(34,211,238,0.35)] bg-[#0F2A33] text-sm font-semibold text-[#22D3EE]">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-[15px] leading-relaxed text-[#CBD5E1]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-10">
              <h3 className="text-base font-semibold text-[#F1F5F9]">
                Prefer another way?
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {contactLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="flex w-full items-center gap-3 rounded-xl border border-[#1F2937] bg-[#111827] px-[18px] py-3.5 transition-colors duration-200 hover:border-[rgba(34,211,238,0.4)]"
                    >
                      <Icon aria-hidden="true" className="h-5 w-5 text-[#22D3EE]" />
                      <span className="text-[15px] text-[#F1F5F9]">
                        {link.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 border-t border-[#1F2937] pt-6">
              <h3 className="text-base font-semibold text-[#F1F5F9]">
                What I'll cover on the call
              </h3>
              <ul className="mt-4 space-y-3">
                {[
                  'Understand your requirements, business context, and current setup',
                  'Discuss your goals, challenges, and what you want the system to improve',
                  'Recommend a tailored solution, scope, and practical next steps',
                  'After the call, send a professional .docx proposal outlining the deliverables, timeline, and pricing',
                ].map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1]"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="order-1 md:order-2 md:col-span-3">
            <div
              aria-live="polite"
              aria-atomic="true"
              className="rounded-2xl border border-[#1F2937] bg-[#111827] p-6 sm:p-8"
            >
              {submitStatus === 'success' ? (
                <div className="flex min-h-[440px] flex-col items-center justify-center text-center">
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-14 w-14 text-[#22D3EE]"
                  />
                  <h3 className="mt-6 text-2xl font-semibold text-[#F1F5F9]">
                    Thanks, I got your message
                  </h3>
                  <p className="mt-3 max-w-md text-[#94A3B8]">
                    I'll reply within 24 hours and we'll set up your free call.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-semibold text-[#F1F5F9]">
                    Request your free strategy call
                  </h3>
                  <p className="mt-1 text-sm text-[#94A3B8]">
                    Takes about a minute. No commitment.
                  </p>

                  <form
                    className="mt-6 space-y-5"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                    >
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formFields.website}
                        onChange={handleChange}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-[#CBD5E1]"
                      >
                        Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formFields.name}
                        onChange={handleChange}
                        aria-required="true"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={`${fieldClassName} ${
                          errors.name ? 'border-red-500' : ''
                        }`}
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1 text-[13px] text-[#F87171]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-[#CBD5E1]"
                      >
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formFields.email}
                        onChange={handleChange}
                        aria-required="true"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`${fieldClassName} ${
                          errors.email ? 'border-red-500' : ''
                        }`}
                        placeholder="your.email@example.com"
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1 text-[13px] text-[#F87171]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-medium text-[#CBD5E1]"
                      >
                        WhatsApp or phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formFields.phone}
                        onChange={handleChange}
                        className={fieldClassName}
                        placeholder="Your phone number"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="mb-2 block text-sm font-medium text-[#CBD5E1]"
                      >
                        What do you need help with?
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formFields.service}
                        onChange={handleChange}
                        style={{
                          color: formFields.service ? '#F1F5F9' : '#94A3B8',
                        }}
                        className={fieldClassName}
                      >
                        <option value="">Select an area</option>
                        <option>Meta Ads &amp; Lead Generation</option>
                        <option>Funnels &amp; CRM Setup</option>
                        <option>Workflow Automations</option>
                        <option>AI Voice Agents &amp; Chatbots</option>
                        <option>A full lead system</option>
                        <option>Not sure yet</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-[#CBD5E1]"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formFields.message}
                        onChange={handleChange}
                        className={`${fieldClassName} resize-y`}
                        placeholder="Tell me a bit about your business and what you want to improve"
                      />
                    </div>

                    {submitStatus === 'error' && (
                      <p role="status" className="text-[13px] text-[#F87171]">
                        Something went wrong. Please try again or email me directly.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#22D3EE] px-6 font-semibold text-[#04111A] transition-colors hover:bg-[#06B6D4] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <LoaderCircle
                            aria-hidden="true"
                            className="h-5 w-5 animate-spin"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send aria-hidden="true" className="h-5 w-5" />
                          Request My Free Strategy Call
                        </>
                      )}
                    </button>
                    <p className="text-center text-[13px] text-[#64748B]">
                      I reply within 24 hours.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
