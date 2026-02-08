'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface FormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
}

export default function ContactForm() {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'İsim gereklidir';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'E-posta gereklidir';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Geçerli bir e-posta adresi giriniz';
        }

        if (!formData.subject.trim()) {
            newErrors.subject = 'Konu gereklidir';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Mesaj gereklidir';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Mesaj en az 10 karakter olmalıdır';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus('idle');

        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Here you would integrate with EmailJS or your backend
            console.log('Form submitted:', formData);

            setSubmitStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });

            setTimeout(() => setSubmitStatus('idle'), 5000);
        } catch (error) {
            setSubmitStatus('error');
            setTimeout(() => setSubmitStatus('idle'), 5000);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when user starts typing
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    İsim
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-slate-900/50 border ${errors.name ? 'border-red-500' : 'border-slate-700'
                        } rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-smooth`}
                    placeholder="Adınız Soyadınız"
                />
                {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                )}
            </div>

            {/* Email */}
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    E-posta
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-slate-900/50 border ${errors.email ? 'border-red-500' : 'border-slate-700'
                        } rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-smooth`}
                    placeholder="ornek@email.com"
                />
                {errors.email && (
                    <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                )}
            </div>

            {/* Subject */}
            <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
                    Konu
                </label>
                <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-slate-900/50 border ${errors.subject ? 'border-red-500' : 'border-slate-700'
                        } rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-smooth`}
                    placeholder="Mesajınızın konusu"
                />
                {errors.subject && (
                    <p className="mt-1 text-sm text-red-400">{errors.subject}</p>
                )}
            </div>

            {/* Message */}
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                    Mesaj
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={`w-full px-4 py-3 bg-slate-900/50 border ${errors.message ? 'border-red-500' : 'border-slate-700'
                        } rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-smooth resize-none`}
                    placeholder="Mesajınızı buraya yazın..."
                />
                {errors.message && (
                    <p className="mt-1 text-sm text-red-400">{errors.message}</p>
                )}
            </div>

            {/* Submit Button */}
            <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className="w-full btn-gradient py-3 rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isSubmitting ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Gönderiliyor...
                    </>
                ) : (
                    <>
                        <Send className="w-5 h-5" />
                        Mesaj Gönder
                    </>
                )}
            </motion.button>

            {/* Status Messages */}
            {submitStatus === 'success' && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400"
                >
                    <CheckCircle className="w-5 h-5" />
                    <span>Mesajınız başarıyla gönderildi! En kısa sürede dönüş yapacağım.</span>
                </motion.div>
            )}

            {submitStatus === 'error' && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400"
                >
                    <AlertCircle className="w-5 h-5" />
                    <span>Bir hata oluştu. Lütfen daha sonra tekrar deneyin.</span>
                </motion.div>
            )}
        </form>
    );
}
