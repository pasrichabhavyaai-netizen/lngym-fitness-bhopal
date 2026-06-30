'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { GoldButton } from '@/components/ui/GoldButton';

const programs = [
  'Strength',
  'Conditioning',
  'Hyrox Prep',
  'Private Coaching',
  'Not sure yet',
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // PLACEHOLDER: wire to backend / form-service (Formspree, Resend, Vercel route handler)
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="border border-graphite bg-graphite/30 p-10"
      >
        <div className="gold-line" />
        <h3 className="display mt-6 text-3xl text-ivory">Thank you.</h3>
        <p className="mt-4 max-w-prose-tight text-base leading-relaxed text-ash">
          A coach will be in touch within one working day. If you would rather speak now, call us.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7">
      <Field id="name" label="Name" type="text" required autoComplete="name" />
      <Field
        id="phone"
        label="Phone"
        type="tel"
        required
        autoComplete="tel"
        pattern="[0-9\s+()-]{7,}"
      />
      <SelectField id="program" label="Program of interest" options={programs} />
      <TextareaField id="message" label="A short note (optional)" />

      <div className="pt-2">
        <GoldButton type="submit" variant="solid" withArrow={false} className="w-full sm:w-auto">
          Send enquiry
        </GoldButton>
      </div>

      <p className="text-xs leading-relaxed text-ash">
        By submitting, you agree to be contacted by LN Gym about your enquiry. We never share details.
      </p>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  pattern?: string;
};

function Field({ id, label, type = 'text', required, autoComplete, pattern }: FieldProps) {
  return (
    <div className="group relative">
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        pattern={pattern}
        placeholder=" "
        className="peer block w-full border-b border-graphite bg-transparent px-0 pb-3 pt-7 text-base text-ivory placeholder-transparent transition-colors focus:border-gold focus:outline-none"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-7 origin-left text-base text-ash transition-all duration-300 ease-reveal peer-placeholder-shown:top-7 peer-placeholder-shown:text-base peer-focus:-translate-y-7 peer-focus:scale-90 peer-focus:text-gold peer-[&:not(:placeholder-shown)]:-translate-y-7 peer-[&:not(:placeholder-shown)]:scale-90 peer-[&:not(:placeholder-shown)]:text-ash"
      >
        {label}
        {required && <span className="ml-1 text-gold">*</span>}
      </label>
    </div>
  );
}

function SelectField({ id, label, options }: { id: string; label: string; options: string[] }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="block text-[11px] uppercase tracking-[0.28em] text-ash">
        {label}
      </label>
      <select
        id={id}
        name={id}
        defaultValue={options[0]}
        className="mt-3 block w-full appearance-none border-b border-graphite bg-transparent px-0 pb-3 pt-2 text-base text-ivory focus:border-gold focus:outline-none"
        style={{ backgroundImage: 'none' }}
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-obsidian text-ivory">
            {o}
          </option>
        ))}
      </select>
      <span aria-hidden className="pointer-events-none absolute right-1 bottom-3 text-gold">
        ▾
      </span>
    </div>
  );
}

function TextareaField({ id, label }: { id: string; label: string }) {
  return (
    <div className="group relative">
      <textarea
        id={id}
        name={id}
        rows={3}
        placeholder=" "
        className="peer block w-full resize-none border-b border-graphite bg-transparent px-0 pb-3 pt-7 text-base text-ivory placeholder-transparent transition-colors focus:border-gold focus:outline-none"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-7 origin-left text-base text-ash transition-all duration-300 ease-reveal peer-placeholder-shown:top-7 peer-focus:-translate-y-7 peer-focus:scale-90 peer-focus:text-gold peer-[&:not(:placeholder-shown)]:-translate-y-7 peer-[&:not(:placeholder-shown)]:scale-90 peer-[&:not(:placeholder-shown)]:text-ash"
      >
        {label}
      </label>
    </div>
  );
}
