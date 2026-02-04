import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from './ContactForm';

// Mock fetch globally
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('ContactForm', () => {
    beforeEach(() => {
        vi.useFakeTimers({ shouldAdvanceTime: true });
        // Reset mock before each test
        mockFetch.mockReset();
        // Default successful response
        mockFetch.mockResolvedValue({
            ok: true,
            json: () => Promise.resolve({ success: true, message: 'Success', leadId: 'TEST-123' }),
        });
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('renders all form fields', () => {
        render(<ContactForm />);

        expect(screen.getByPlaceholderText(/first name/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/last name/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/phone number/i)).toBeInTheDocument();
        expect(screen.getByRole('combobox')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /request free estimate/i })).toBeInTheDocument();
    });

    it('has required aria attributes on required fields', () => {
        render(<ContactForm />);

        const firstName = screen.getByPlaceholderText(/first name/i);
        const lastName = screen.getByPlaceholderText(/last name/i);
        const phone = screen.getByPlaceholderText(/phone number/i);
        const service = screen.getByRole('combobox');

        expect(firstName).toHaveAttribute('aria-required', 'true');
        expect(lastName).toHaveAttribute('aria-required', 'true');
        expect(phone).toHaveAttribute('aria-required', 'true');
        expect(service).toHaveAttribute('aria-required', 'true');
    });

    it('shows validation error for empty first name on blur', async () => {
        const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
        render(<ContactForm />);

        const firstName = screen.getByPlaceholderText(/first name/i);
        await user.click(firstName);
        await user.tab(); // blur

        await waitFor(() => {
            expect(screen.getByText(/first name is required/i)).toBeInTheDocument();
        });
    });

    it('shows validation error for invalid phone number', async () => {
        const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
        render(<ContactForm />);

        const phone = screen.getByPlaceholderText(/phone number/i);
        await user.type(phone, '123');
        await user.tab();

        await waitFor(() => {
            expect(screen.getByText(/valid phone number/i)).toBeInTheDocument();
        });
    });

    it('clears error when user starts typing', async () => {
        const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
        render(<ContactForm />);

        const firstName = screen.getByPlaceholderText(/first name/i);
        await user.click(firstName);
        await user.tab();

        await waitFor(() => {
            expect(screen.getByText(/first name is required/i)).toBeInTheDocument();
        });

        await user.type(firstName, 'John');

        await waitFor(() => {
            expect(screen.queryByText(/first name is required/i)).not.toBeInTheDocument();
        });
    });

    it('submits form with valid data', async () => {
        // Make fetch hang to test submitting state
        mockFetch.mockImplementation(() => new Promise(() => {})); // Never resolves

        const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
        render(<ContactForm />);

        await user.type(screen.getByPlaceholderText(/first name/i), 'John');
        await user.type(screen.getByPlaceholderText(/last name/i), 'Doe');
        await user.type(screen.getByPlaceholderText(/phone number/i), '(929) 555-1234');
        await user.selectOptions(screen.getByRole('combobox'), 'ac-repair');

        const submitButton = screen.getByRole('button', { name: /request free estimate/i });
        await user.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText(/submitting/i)).toBeInTheDocument();
        });
    });

    it('shows success message after successful submission', async () => {
        const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
        render(<ContactForm />);

        await user.type(screen.getByPlaceholderText(/first name/i), 'John');
        await user.type(screen.getByPlaceholderText(/last name/i), 'Doe');
        await user.type(screen.getByPlaceholderText(/phone number/i), '(929) 555-1234');
        await user.selectOptions(screen.getByRole('combobox'), 'ac-repair');

        const submitButton = screen.getByRole('button', { name: /request free estimate/i });
        await user.click(submitButton);

        // Advance timer to simulate API call
        vi.advanceTimersByTime(2000);

        await waitFor(() => {
            expect(screen.getByText(/thank you/i)).toBeInTheDocument();
        });
    });

    it('disables submit button while submitting', async () => {
        const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
        render(<ContactForm />);

        await user.type(screen.getByPlaceholderText(/first name/i), 'John');
        await user.type(screen.getByPlaceholderText(/last name/i), 'Doe');
        await user.type(screen.getByPlaceholderText(/phone number/i), '(929) 555-1234');
        await user.selectOptions(screen.getByRole('combobox'), 'ac-repair');

        const submitButton = screen.getByRole('button', { name: /request free estimate/i });
        await user.click(submitButton);

        await waitFor(() => {
            expect(submitButton).toBeDisabled();
        });
    });

    it('renders compact variant without email and message fields', () => {
        render(<ContactForm variant="compact" />);

        expect(screen.getByPlaceholderText(/first name/i)).toBeInTheDocument();
        expect(screen.queryByPlaceholderText(/email/i)).not.toBeInTheDocument();
        expect(screen.queryByPlaceholderText(/tell us about/i)).not.toBeInTheDocument();
    });

    it('calls onSuccess callback after successful submission', async () => {
        const onSuccess = vi.fn();
        const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
        render(<ContactForm onSuccess={onSuccess} />);

        await user.type(screen.getByPlaceholderText(/first name/i), 'John');
        await user.type(screen.getByPlaceholderText(/last name/i), 'Doe');
        await user.type(screen.getByPlaceholderText(/phone number/i), '(929) 555-1234');
        await user.selectOptions(screen.getByRole('combobox'), 'ac-repair');

        const submitButton = screen.getByRole('button', { name: /request free estimate/i });
        await user.click(submitButton);

        vi.advanceTimersByTime(2000);

        await waitFor(() => {
            expect(onSuccess).toHaveBeenCalled();
        });
    });
});
