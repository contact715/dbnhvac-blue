import { NextRequest, NextResponse } from 'next/server';

// ═══════════════════════════════════════════════════════════════════
// CONTACT FORM API ENDPOINT
// Handles form submissions, validation, and notifications
// ═══════════════════════════════════════════════════════════════════

interface ContactFormData {
    firstName: string;
    lastName: string;
    phone: string;
    email?: string;
    service: string;
    message?: string;
}

interface ValidationError {
    field: string;
    message: string;
}

// Server-side validation
function validateFormData(data: ContactFormData): ValidationError[] {
    const errors: ValidationError[] = [];

    // First name validation
    if (!data.firstName?.trim()) {
        errors.push({ field: 'firstName', message: 'First name is required' });
    } else if (data.firstName.length < 2) {
        errors.push({ field: 'firstName', message: 'First name must be at least 2 characters' });
    }

    // Last name validation
    if (!data.lastName?.trim()) {
        errors.push({ field: 'lastName', message: 'Last name is required' });
    } else if (data.lastName.length < 2) {
        errors.push({ field: 'lastName', message: 'Last name must be at least 2 characters' });
    }

    // Phone validation
    const phoneRegex = /^[\d\s\-\(\)\+]{10,}$/;
    if (!data.phone?.trim()) {
        errors.push({ field: 'phone', message: 'Phone number is required' });
    } else if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
        errors.push({ field: 'phone', message: 'Please enter a valid phone number' });
    }

    // Email validation (optional but must be valid if provided)
    if (data.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            errors.push({ field: 'email', message: 'Please enter a valid email address' });
        }
    }

    // Service validation
    const validServices = ['ac-repair', 'heating', 'installation', 'maintenance', 'emergency'];
    if (!data.service) {
        errors.push({ field: 'service', message: 'Please select a service' });
    } else if (!validServices.includes(data.service)) {
        errors.push({ field: 'service', message: 'Invalid service selected' });
    }

    return errors;
}

// Format phone number for display
function formatPhone(phone: string): string {
    const digits = phone.replace(/\D/g, '');
    if (digits.length === 10) {
        return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }
    return phone;
}

// Service labels for notifications
const serviceLabels: Record<string, string> = {
    'ac-repair': 'AC Repair',
    'heating': 'Heating Service',
    'installation': 'New Installation',
    'maintenance': 'Maintenance',
    'emergency': 'Emergency Service',
};

export async function POST(request: NextRequest) {
    try {
        const data: ContactFormData = await request.json();

        // Validate input
        const errors = validateFormData(data);
        if (errors.length > 0) {
            return NextResponse.json(
                { success: false, errors },
                { status: 400 }
            );
        }

        // Prepare lead data
        const leadData = {
            firstName: data.firstName.trim(),
            lastName: data.lastName.trim(),
            phone: formatPhone(data.phone),
            email: data.email?.trim() || null,
            service: data.service,
            serviceLabel: serviceLabels[data.service],
            message: data.message?.trim() || null,
            submittedAt: new Date().toISOString(),
            source: 'website',
            // Add tracking data
            userAgent: request.headers.get('user-agent'),
            ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
        };

        // Log the lead (in production, save to database)
        console.log('📧 New Lead Received:', {
            name: `${leadData.firstName} ${leadData.lastName}`,
            phone: leadData.phone,
            email: leadData.email,
            service: leadData.serviceLabel,
            message: leadData.message,
            submittedAt: leadData.submittedAt,
        });

        // TODO: Integration options (uncomment and configure as needed)

        // Option 1: Send email notification
        // await sendEmailNotification(leadData);

        // Option 2: Save to database (Prisma/MongoDB/etc)
        // await db.lead.create({ data: leadData });

        // Option 3: Send to CRM (HubSpot, Salesforce, etc)
        // await sendToHubSpot(leadData);

        // Option 4: Send to Zapier webhook
        // await fetch(process.env.ZAPIER_WEBHOOK_URL, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(leadData),
        // });

        // Option 5: Send to Google Sheets via Apps Script
        // await sendToGoogleSheets(leadData);

        // Simulate processing delay (remove in production)
        // await new Promise(resolve => setTimeout(resolve, 500));

        return NextResponse.json({
            success: true,
            message: 'Thank you! We will contact you within 2 hours.',
            leadId: `LEAD-${Date.now()}`, // Generate actual ID in production
        });

    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Something went wrong. Please try again or call us directly.',
            },
            { status: 500 }
        );
    }
}

// Health check endpoint
export async function GET() {
    return NextResponse.json({
        status: 'ok',
        endpoint: '/api/contact',
        methods: ['POST'],
        timestamp: new Date().toISOString(),
    });
}
