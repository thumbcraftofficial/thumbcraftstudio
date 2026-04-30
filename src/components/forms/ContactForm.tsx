import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Upload, CheckCircle, AlertCircle, X } from 'lucide-react';
import emailjs from '@emailjs/browser';

const niches = [
  'Digital Marketing',
  'Documentary',
  'Finance & Trading',
  'Gaming',
  'Podcast',
  'Tech & Gadgets',
  'Vlog & Lifestyle',
  'Education',
  'Music',
  'Other'
];

interface FormData {
  name: string;
  email: string;
  channel: string;
  niche: string;
  details: string;
}

interface FormErrors {
  [key: string]: string;
}

export function ContactForm() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    channel: '',
    niche: '',
    details: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    // Channel is now optional - no validation needed
    if (!formData.niche) newErrors.niche = 'Please select your niche';
    if (!formData.details.trim()) newErrors.details = 'Please describe your project';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      // EmailJS parameters
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        to_email: import.meta.env.VITE_EMAILJS_TO_EMAIL,
        channel: formData.channel || 'Not provided',
        niche: formData.niche,
        message: formData.details,
        file_name: fileName || 'No file attached'
      };

      // Send email via EmailJS
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setIsSubmitted(true);
      
      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          channel: '',
          niche: '',
          details: ''
        });
        setFileName('');
      }, 5000);

    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitError('Failed to send message. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[var(--bg-primary)]" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Let's{' '}
            <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto text-lg">
            We partner with serious creators ready to grow. Submit your application below.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success"
              className="text-center p-12 rounded-2xl bg-[var(--bg-secondary)] border border-green-500/20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
              </motion.div>
              <h3 className="font-heading text-2xl font-bold mb-3">Application Received!</h3>
              <p className="text-[var(--text-secondary)]">
                We'll be in touch within 24 hours. Check your email for a confirmation.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="space-y-6 p-8 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)]"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {submitError && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border ${
                    errors.name ? 'border-red-400' : 'border-[var(--border-color)]'
                  } focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all text-[var(--text-primary)]`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border ${
                    errors.email ? 'border-red-400' : 'border-[var(--border-color)]'
                  } focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all text-[var(--text-primary)]`}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.email}
                  </p>
                )}
              </div>

              {/* YouTube Channel */}
              <div>
                <label htmlFor="channel" className="block text-sm font-medium mb-2">
                  YouTube Channel Link <span className="text-[var(--text-secondary)] font-normal text-xs">(Optional)</span>
                </label>
                <input
                  id="channel"
                  type="url"
                  value={formData.channel}
                  onChange={(e) => handleChange('channel', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border ${
                    errors.channel ? 'border-red-400' : 'border-[var(--border-color)]'
                  } focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all text-[var(--text-primary)]`}
                  placeholder="https://youtube.com/@yourchannel"
                />
                {errors.channel && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.channel}
                  </p>
                )}
              </div>

              {/* Niche */}
              <div>
                <label htmlFor="niche" className="block text-sm font-medium mb-2">
                  Niche <span className="text-red-400">*</span>
                </label>
                <select
                  id="niche"
                  value={formData.niche}
                  onChange={(e) => handleChange('niche', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border ${
                    errors.niche ? 'border-red-400' : 'border-[var(--border-color)]'
                  } focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all text-[var(--text-primary)] appearance-none cursor-pointer`}
                >
                  <option value="">Select your niche...</option>
                  {niches.map(niche => (
                    <option key={niche} value={niche}>{niche}</option>
                  ))}
                </select>
                {errors.niche && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.niche}
                  </p>
                )}
              </div>

              {/* Details */}
              <div>
                <label htmlFor="details" className="block text-sm font-medium mb-2">
                  Project Details <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="details"
                  value={formData.details}
                  onChange={(e) => handleChange('details', e.target.value)}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border ${
                    errors.details ? 'border-red-400' : 'border-[var(--border-color)]'
                  } focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all text-[var(--text-primary)] resize-none`}
                  placeholder="Tell us about your video topic, style preferences, and goals..."
                />
                {errors.details && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.details}
                  </p>
                )}
              </div>

              {/* File Upload (Note display only) */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Reference Image <span className="text-[var(--text-secondary)] font-normal text-xs">(Note: File names shown, actual upload coming soon)</span>
                </label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full p-4 rounded-xl bg-[var(--bg-primary)] border border-dashed border-[var(--border-color)] hover:border-purple-500/30 cursor-pointer transition-all text-center"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  {fileName ? (
                    <div className="flex items-center justify-center gap-2 text-sm text-[var(--text-secondary)]">
                      <span>{fileName}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFileName('');
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 text-sm text-[var(--text-muted)]">
                      <Upload className="w-4 h-4" />
                      <span>Drop file or click to upload</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl btn-glow hover:from-purple-500 hover:to-blue-500 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Submit Application
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}