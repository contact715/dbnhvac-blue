'use client';

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

// ═══════════════════════════════════════════════════════════════════
// CONTACT FORM COMPONENT — With Validation
// ═══════════════════════════════════════════════════════════════════

interface FormData {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    service: string;
    message: string;
}

interface FormErrors {
    firstName?: string;
    lastName?: string;
    phone?: string;
    email?: string;
    service?: string;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const SERVICE_OPTIONS = [
    { value: '', label: 'Select Service Needed' },
    { value: 'ac-repair', label: 'AC Repair' },
    { value: 'heating', label: 'Heating Service' },
    { value: 'installation', label: 'New Installation' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'emergency', label: 'Emergency Service' },
];

const inputStyles = cn(
    'w-full px-4 py-3 rounded-xl',
    'bg-[#f8f9fa] border border-gray-200',
    'text-[#5a6270] placeholder-[#9ca3af]',
    'focus:border-[#887D72] focus:ring-2 focus:ring-[#887D72]/20 outline-none',
    'transition-all hover:border-gray-300'
);

const errorInputStyles = 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20';

const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[\d\s\-\(\)\+]{10,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
};

const validateEmail = (email: string): boolean => {
    if (!email) return true; // Email is optional
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

interface ContactFormProps {
    className?: string;
    variant?: 'default' | 'compact';
    onSuccess?: () => void;
}

export function ContactForm({ className, variant = 'default', onSuccess }: ContactFormProps) {
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        service: '',
        message: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState<FormStatus>('idle');
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    const validateField = useCallback((name: keyof FormData, value: string): string | undefined => {
        switch (name) {
            case 'firstName':
                if (!value.trim()) return 'First name is required';
                if (value.length < 2) return 'First name must be at least 2 characters';
                break;
            case 'lastName':
                if (!value.trim()) return 'Last name is required';
                if (value.length < 2) return 'Last name must be at least 2 characters';
                break;
            case 'phone':
                if (!value.trim()) return 'Phone number is required';
                if (!validatePhone(value)) return 'Please enter a valid phone number';
                break;
            case 'email':
                if (value && !validateEmail(value)) return 'Please enter a valid email address';
                break;
            case 'service':
                if (!value) return 'Please select a service';
                break;
        }
        return undefined;
    }, []);

    const validateForm = useCallback((): boolean => {
        const newErrors: FormErrors = {};
        let isValid = true;

        (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
            const error = validateField(key, formData[key]);
            if (error) {
                newErrors[key as keyof FormErrors] = error;
                isValid = false;
            }
        });

        setErrors(newErrors);
        return isValid;
    }, [formData, validateField]);

    const handleChange = useCallback((
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when user starts typing
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    }, [errors]);

    const handleBlur = useCallback((
        e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));

        // Validate on blur
        const error = validateField(name as keyof FormData, value);
        if (error) {
            setErrors(prev => ({ ...prev, [name]: error }));
        }
    }, [validateField]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Mark all fields as touched
        const allTouched = Object.keys(formData).reduce((acc, key) => {
            acc[key] = true;
            return acc;
        }, {} as Record<string, boolean>);
        setTouched(allTouched);

        if (!validateForm()) {
            // Focus first error field
            const firstErrorField = Object.keys(errors)[0];
            if (firstErrorField) {
                const element = document.getElementById(firstErrorField);
                element?.focus();
            }
            return;
        }

        setStatus('submitting');

        try {
            // Send to API endpoint
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                // Handle server-side validation errors
                if (result.errors && Array.isArray(result.errors)) {
                    const serverErrors: FormErrors = {};
                    result.errors.forEach((err: { field: string; message: string }) => {
                        serverErrors[err.field as keyof FormErrors] = err.message;
                    });
                    setErrors(serverErrors);
                    throw new Error('Validation failed');
                }
                throw new Error(result.message || 'Failed to submit');
            }

            setStatus('success');
            setFormData({
                firstName: '',
                lastName: '',
                phone: '',
                email: '',
                service: '',
                message: '',
            });
            setTouched({});
            onSuccess?.();
        } catch {
            setStatus('error');
        }
    };

    const isCompact = variant === 'compact';

    return (
        <form
            className={cn('space-y-4', className)}
            onSubmit={handleSubmit}
            aria-label="Request Free Estimate Form"
            noValidate
        >
            {status === 'success' ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 rounded-xl bg-green-500/10 border border-green-500/30 text-center"
                >
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                        <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-[#5a6270] mb-2">Thank You!</h3>
                    <p className="text-[#7D8597]">
                        We've received your request and will contact you within 2 hours.
                    </p>
                </motion.div>
            ) : (
                <>
                    {/* Name Fields */}
                    <div className={cn('grid gap-4', isCompact ? 'grid-cols-1' : 'grid-cols-2')}>
                        <div>
                            <label htmlFor="firstName" className="sr-only">First Name</label>
                            <input
                                id="firstName"
                                name="firstName"
                                type="text"
                                value={formData.firstName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="First Name *"
                                required
                                aria-required="true"
                                aria-invalid={touched.firstName && !!errors.firstName}
                                aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                                className={cn(inputStyles, touched.firstName && errors.firstName && errorInputStyles)}
                            />
                            {touched.firstName && errors.firstName && (
                                <p id="firstName-error" className="mt-1 text-sm text-red-400" role="alert">
                                    {errors.firstName}
                                </p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="lastName" className="sr-only">Last Name</label>
                            <input
                                id="lastName"
                                name="lastName"
                                type="text"
                                value={formData.lastName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Last Name *"
                                required
                                aria-required="true"
                                aria-invalid={touched.lastName && !!errors.lastName}
                                aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                                className={cn(inputStyles, touched.lastName && errors.lastName && errorInputStyles)}
                            />
                            {touched.lastName && errors.lastName && (
                                <p id="lastName-error" className="mt-1 text-sm text-red-400" role="alert">
                                    {errors.lastName}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Phone */}
                    <div>
                        <label htmlFor="phone" className="sr-only">Phone Number</label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Phone Number *"
                            required
                            aria-required="true"
                            aria-invalid={touched.phone && !!errors.phone}
                            aria-describedby={errors.phone ? 'phone-error' : undefined}
                            className={cn(inputStyles, touched.phone && errors.phone && errorInputStyles)}
                        />
                        {touched.phone && errors.phone && (
                            <p id="phone-error" className="mt-1 text-sm text-red-400" role="alert">
                                {errors.phone}
                            </p>
                        )}
                    </div>

                    {/* Email (Optional) */}
                    {!isCompact && (
                        <div>
                            <label htmlFor="email" className="sr-only">Email Address (Optional)</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Email Address (Optional)"
                                aria-invalid={touched.email && !!errors.email}
                                aria-describedby={errors.email ? 'email-error' : undefined}
                                className={cn(inputStyles, touched.email && errors.email && errorInputStyles)}
                            />
                            {touched.email && errors.email && (
                                <p id="email-error" className="mt-1 text-sm text-red-400" role="alert">
                                    {errors.email}
                                </p>
                            )}
                        </div>
                    )}

                    {/* Service Select */}
                    <div>
                        <label htmlFor="service" className="sr-only">Select Service Needed</label>
                        <select
                            id="service"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            required
                            aria-required="true"
                            aria-invalid={touched.service && !!errors.service}
                            aria-describedby={errors.service ? 'service-error' : undefined}
                            className={cn(
                                inputStyles,
                                'text-[#9ca3af]',
                                formData.service && 'text-[#5a6270]',
                                touched.service && errors.service && errorInputStyles
                            )}
                        >
                            {SERVICE_OPTIONS.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        {touched.service && errors.service && (
                            <p id="service-error" className="mt-1 text-sm text-red-400" role="alert">
                                {errors.service}
                            </p>
                        )}
                    </div>

                    {/* Message */}
                    {!isCompact && (
                        <div>
                            <label htmlFor="message" className="sr-only">Tell us about your project</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={3}
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us about your project..."
                                className={cn(inputStyles, 'resize-none')}
                            />
                        </div>
                    )}

                    {/* Error Message */}
                    {status === 'error' && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 rounded-xl bg-red-500/10 border border-red-500/30"
                            role="alert"
                        >
                            <p className="text-red-400 text-sm">
                                Something went wrong. Please try again or call us directly.
                            </p>
                        </motion.div>
                    )}

                    {/* Submit Button */}
                    <motion.button
                        type="submit"
                        disabled={status === 'submitting'}
                        whileHover={{ scale: status === 'submitting' ? 1 : 1.02, y: status === 'submitting' ? 0 : -2 }}
                        whileTap={{ scale: status === 'submitting' ? 1 : 0.98 }}
                        className={cn(
                            'w-full py-4 font-bold rounded-xl transition-all duration-300',
                            'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                            'hover:from-[#9a8d82] hover:to-[#8d95a7]',
                            'text-white shadow-[0_8px_30px_rgba(136,125,114,0.3)]',
                            'hover:shadow-[0_15px_50px_rgba(136,125,114,0.5)]',
                            'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100'
                        )}
                    >
                        {status === 'submitting' ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        fill="none"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    />
                                </svg>
                                Submitting...
                            </span>
                        ) : (
                            'Request Free Estimate'
                        )}
                    </motion.button>
                </>
            )}
        </form>
    );
}

export default ContactForm;
