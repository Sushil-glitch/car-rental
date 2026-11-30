import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Send } from 'lucide-react';
import { nameRules, phoneRules, emailRules, requiredRule } from '../../utils/validators';
import { useData } from '../../context/DataContext';

export default function ContactForm() {
  const { addBooking } = useData();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 500));
    addBooking({ ...data, source: 'Contact Page' });
    toast.success("Message sent! We'll get back to you shortly.");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card p-6 sm:p-8 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-darkText dark:text-slate-200">
            Full Name
          </label>
          <input
            id="c-name"
            type="text"
            placeholder="Your name"
            className={`input-field ${errors.name ? 'input-error' : ''}`}
            {...register('name', nameRules)}
          />
          {errors.name && <p className="mt-1 text-xs text-danger">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-1.5 block text-sm font-medium text-darkText dark:text-slate-200">
            Phone Number
          </label>
          <input
            id="c-phone"
            type="tel"
            placeholder="10-digit mobile number"
            className={`input-field ${errors.phone ? 'input-error' : ''}`}
            {...register('phone', phoneRules)}
          />
          {errors.phone && <p className="mt-1 text-xs text-danger">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-darkText dark:text-slate-200">
          Email Address
        </label>
        <input
          id="c-email"
          type="email"
          placeholder="you@example.com"
          className={`input-field ${errors.email ? 'input-error' : ''}`}
          {...register('email', emailRules)}
        />
        {errors.email && <p className="mt-1 text-xs text-danger">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="c-subject" className="mb-1.5 block text-sm font-medium text-darkText dark:text-slate-200">
          Subject
        </label>
        <input
          id="c-subject"
          type="text"
          placeholder="What is this regarding?"
          className={`input-field ${errors.subject ? 'input-error' : ''}`}
          {...register('subject', requiredRule('Subject'))}
        />
        {errors.subject && <p className="mt-1 text-xs text-danger">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium text-darkText dark:text-slate-200">
          Message
        </label>
        <textarea
          id="c-message"
          rows={4}
          placeholder="Tell us about your trip — dates, pickup, drop, number of travellers…"
          className={`input-field resize-none ${errors.message ? 'input-error' : ''}`}
          {...register('message', requiredRule('Message'))}
        />
        {errors.message && <p className="mt-1 text-xs text-danger">{errors.message.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
        <Send size={16} />
        {isSubmitting ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}
