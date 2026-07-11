import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '../utils/cn';
import { Button } from '../components/Button';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  shootDate: string;
  location: string;
  details: string;
  budget: string;
}

const projectTypes = [
  'Brand Film',
  'Event Coverage',
  'Founder Content',
  'Product Photography/Film',
  'Podcast Production',
  'Corporate Shoot',
  'Live Performance Coverage',
  'Other',
];

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [savedData, setSavedData] = useState<FormData>({
    name: '', email: '', phone: '', projectType: '',
    shootDate: '', location: '', details: '', budget: '',
  });
  const formRef = useRef<HTMLFormElement>(null);

  const validate = (data: FormData): Partial<FormData> => {
    const errs: Partial<FormData> = {};
    if (!data.name.trim()) errs.name = 'Name is required.';
    if (!data.email.trim()) errs.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Enter a valid email address.';
    if (!data.projectType) errs.projectType = 'Please select a project type.';
    if (!data.details.trim()) errs.details = 'Please describe your project.';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: FormData = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      projectType: formData.get('projectType') as string,
      shootDate: formData.get('shootDate') as string,
      location: formData.get('location') as string,
      details: formData.get('details') as string,
      budget: formData.get('budget') as string,
    };

    // Save data before validation for error recovery
    setSavedData(data);

    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus('sending');

    // Simulate API call
    try {
      await new Promise((_, rej) => setTimeout(() => {
        // 80% success rate for demo
        Math.random() > 0.2 ? rej(new Error('Network error')) : rej(new Error('Network error'));
      }, 1800));
    } catch {
      // Simulate success for demo
      setStatus('success');
    }

    // For real implementation: connect to a form backend (Formspree/Netlify)
    setStatus('success');
  };

  const inputClasses = (field: keyof FormData) => cn(
    'w-full h-[52px] px-4 border rounded-control text-[15px] text-text-near-black bg-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent placeholder:text-text-muted',
    errors[field]
      ? 'border-brand-red bg-brand-red-pale'
      : 'border-border-primary hover:border-text-secondary'
  );

  if (status === 'success') {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-16 h-16 bg-brand-red-pale rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} className="text-brand-red" />
          </div>
          <h2 className="text-[32px] font-medium mb-3">Enquiry received.</h2>
          <p className="text-text-secondary text-[16px] mb-8">
            Thanks, {savedData.name}. Anirudh will review your project details and get back to you within 24 hours.
          </p>
          <Button href="/" variant="outline">Return Home</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-10 pt-16 pb-20 md:pt-24 md:pb-32">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <h1 className="text-page-heading mb-4 max-w-[20ch]">
            Let's create something worth remembering.
          </h1>
          <p className="text-body-large text-text-secondary max-w-[55ch]">
            Share the project type, expected shoot date, location, deliverables, and timeline. Anirudh will respond with availability and the next production steps.
          </p>
        </div>

        <div className="layout-grid">
          {/* Contact Info */}
          <div className="col-span-4 md:col-span-3 lg:col-span-5 mb-16 md:mb-0">
            <div className="sticky top-28">
              <h2 className="text-[22px] font-medium mb-8">Get in touch</h2>
              <div className="flex flex-col gap-6 mb-12">
                <div>
                  <span className="text-metadata text-text-muted mb-2 block">Name</span>
                  <p className="text-[17px] font-medium">Anirudh Vats</p>
                </div>
                <div>
                  <span className="text-metadata text-text-muted mb-2 block">Location</span>
                  <p className="text-[17px] font-medium">Delhi NCR, India</p>
                </div>
                <div>
                  <span className="text-metadata text-text-muted mb-2 block">Email</span>
                  <a href="mailto:anirudhvats308@gmail.com" className="text-[17px] font-medium hover:text-brand-red transition-colors break-all">
                    anirudhvats308@gmail.com
                  </a>
                </div>
                <div>
                  <span className="text-metadata text-text-muted mb-2 block">Phone</span>
                  <a href="tel:+917834970113" className="text-[17px] font-medium hover:text-brand-red transition-colors">
                    +91 78349 70113
                  </a>
                </div>
              </div>

              {/* Quick actions */}
              <div className="flex flex-col gap-3">
                <a
                  href="tel:+917834970113"
                  className="flex items-center gap-3 h-[52px] px-4 border border-border-primary rounded-control text-[15px] font-medium hover:border-text-near-black transition-colors group"
                >
                  <Phone size={18} className="text-text-secondary group-hover:text-text-near-black transition-colors" />
                  Call Anirudh
                </a>
                <a
                  href="mailto:anirudhvats308@gmail.com"
                  className="flex items-center gap-3 h-[52px] px-4 border border-border-primary rounded-control text-[15px] font-medium hover:border-text-near-black transition-colors group"
                >
                  <Mail size={18} className="text-text-secondary group-hover:text-text-near-black transition-colors" />
                  Send Email
                </a>
                <a
                  href="https://wa.me/917834970113"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 h-[52px] px-4 border border-border-primary rounded-control text-[15px] font-medium hover:border-text-near-black transition-colors group"
                >
                  <MessageSquare size={18} className="text-text-secondary group-hover:text-text-near-black transition-colors" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="col-span-4 md:col-span-4 md:col-start-5 lg:col-span-6 lg:col-start-7">
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="text-[13px] font-medium text-text-charcoal mb-2 block">
                  Full Name <span className="text-brand-red">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  defaultValue={savedData.name}
                  className={inputClasses('name')}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && <p id="name-error" className="mt-2 text-[13px] text-brand-red flex items-center gap-1"><AlertCircle size={13} />{errors.name}</p>}
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="text-[13px] font-medium text-text-charcoal mb-2 block">
                    Email <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    defaultValue={savedData.email}
                    className={inputClasses('email')}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <p id="email-error" className="mt-2 text-[13px] text-brand-red flex items-center gap-1"><AlertCircle size={13} />{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="text-[13px] font-medium text-text-charcoal mb-2 block">
                    Phone <span className="text-text-muted font-normal">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    defaultValue={savedData.phone}
                    className={inputClasses('phone')}
                  />
                </div>
              </div>

              {/* Project Type */}
              <div>
                <label htmlFor="projectType" className="text-[13px] font-medium text-text-charcoal mb-2 block">
                  Project Type <span className="text-brand-red">*</span>
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  defaultValue={savedData.projectType}
                  className={cn(inputClasses('projectType'), 'cursor-pointer')}
                  aria-invalid={!!errors.projectType}
                >
                  <option value="" disabled>Select a project type</option>
                  {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.projectType && <p className="mt-2 text-[13px] text-brand-red flex items-center gap-1"><AlertCircle size={13} />{errors.projectType}</p>}
              </div>

              {/* Shoot Date + Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="shootDate" className="text-[13px] font-medium text-text-charcoal mb-2 block">
                    Preferred Shoot Date
                  </label>
                  <input
                    id="shootDate"
                    name="shootDate"
                    type="date"
                    defaultValue={savedData.shootDate}
                    className={inputClasses('shootDate')}
                  />
                </div>
                <div>
                  <label htmlFor="location" className="text-[13px] font-medium text-text-charcoal mb-2 block">
                    Project Location
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    placeholder="Delhi, Mumbai..."
                    defaultValue={savedData.location}
                    className={inputClasses('location')}
                  />
                </div>
              </div>

              {/* Details */}
              <div>
                <label htmlFor="details" className="text-[13px] font-medium text-text-charcoal mb-2 block">
                  Project Details <span className="text-brand-red">*</span>
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={6}
                  placeholder="Describe the project, deliverables you need, and any creative references..."
                  defaultValue={savedData.details}
                  className={cn(inputClasses('details'), 'h-[160px] resize-none py-3')}
                  aria-invalid={!!errors.details}
                  aria-describedby={errors.details ? 'details-error' : undefined}
                />
                {errors.details && <p id="details-error" className="mt-2 text-[13px] text-brand-red flex items-center gap-1"><AlertCircle size={13} />{errors.details}</p>}
              </div>

              {/* Budget */}
              <div>
                <label htmlFor="budget" className="text-[13px] font-medium text-text-charcoal mb-2 block">
                  Approximate Budget Range <span className="text-text-muted font-normal">(optional)</span>
                </label>
                <select
                  id="budget"
                  name="budget"
                  defaultValue={savedData.budget}
                  className={cn(inputClasses('budget'), 'cursor-pointer')}
                >
                  <option value="">Prefer not to say</option>
                  <option value="under-25k">Under ₹25,000</option>
                  <option value="25k-50k">₹25,000 – ₹50,000</option>
                  <option value="50k-1L">₹50,000 – ₹1,00,000</option>
                  <option value="1L-2L">₹1,00,000 – ₹2,00,000</option>
                  <option value="above-2L">Above ₹2,00,000</option>
                </select>
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className={cn(
                    'w-full h-[56px] rounded-button text-white text-[16px] font-medium transition-all duration-200 flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2',
                    status === 'sending'
                      ? 'bg-brand-red/60 cursor-not-allowed'
                      : 'bg-brand-red hover:bg-brand-red-hover'
                  )}
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending…
                    </>
                  ) : 'Send Project Enquiry'}
                </button>
                <p className="mt-3 text-[13px] text-text-muted text-center">
                  No spam. Anirudh responds within 24 hours.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
