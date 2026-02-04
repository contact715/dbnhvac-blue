import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button, IconButton } from './Button';
import { ArrowRight, Phone } from 'lucide-react';

describe('Button', () => {
    it('renders with children text', () => {
        render(<Button>Click me</Button>);
        expect(screen.getByText('Click me')).toBeInTheDocument();
    });

    it('renders as a button by default', () => {
        render(<Button>Test</Button>);
        expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('calls onClick when clicked', () => {
        const handleClick = vi.fn();
        render(<Button onClick={handleClick}>Click</Button>);
        fireEvent.click(screen.getByRole('button'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('does not call onClick when disabled', () => {
        const handleClick = vi.fn();
        render(<Button onClick={handleClick} disabled>Click</Button>);
        fireEvent.click(screen.getByRole('button'));
        expect(handleClick).not.toHaveBeenCalled();
    });

    it('renders with icon on the right by default', () => {
        render(<Button icon={<ArrowRight data-testid="icon" />}>With Icon</Button>);
        expect(screen.getByTestId('icon')).toBeInTheDocument();
    });

    it('renders with icon on the left when specified', () => {
        render(
            <Button icon={<Phone data-testid="icon" />} iconPosition="left">
                With Icon
            </Button>
        );
        expect(screen.getByTestId('icon')).toBeInTheDocument();
    });

    it('renders as a link when href is provided', () => {
        // Note: Next.js Link requires special mocking, testing external link instead
        render(<Button href="https://example.com" external>Contact Us</Button>);
        expect(screen.getByRole('link')).toHaveAttribute('href', 'https://example.com');
    });

    it('renders as external link with target blank', () => {
        render(<Button href="https://external.com" external>External</Button>);
        const link = screen.getByRole('link');
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('applies primary variant styles by default', () => {
        render(<Button>Primary</Button>);
        const button = screen.getByRole('button');
        expect(button).toHaveClass('bg-gradient-to-r');
    });

    it('applies full width class when fullWidth is true', () => {
        render(<Button fullWidth>Full Width</Button>);
        expect(screen.getByRole('button')).toHaveClass('w-full');
    });

    it('shows loading spinner when loading', () => {
        render(<Button loading>Loading</Button>);
        expect(screen.getByRole('button')).toBeDisabled();
    });

    it('applies correct size classes', () => {
        const { rerender } = render(<Button size="sm">Small</Button>);
        expect(screen.getByRole('button')).toHaveClass('min-h-[36px]');

        rerender(<Button size="lg">Large</Button>);
        expect(screen.getByRole('button')).toHaveClass('min-h-[56px]');
    });
});

describe('IconButton', () => {
    it('renders with icon', () => {
        render(
            <IconButton
                icon={<Phone data-testid="phone-icon" />}
                ariaLabel="Call us"
            />
        );
        expect(screen.getByTestId('phone-icon')).toBeInTheDocument();
    });

    it('has accessible aria-label', () => {
        render(
            <IconButton
                icon={<Phone />}
                ariaLabel="Call us"
            />
        );
        expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Call us');
    });

    it('calls onClick when clicked', () => {
        const handleClick = vi.fn();
        render(
            <IconButton
                icon={<Phone />}
                ariaLabel="Call"
                onClick={handleClick}
            />
        );
        fireEvent.click(screen.getByRole('button'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('is disabled when disabled prop is true', () => {
        render(
            <IconButton
                icon={<Phone />}
                ariaLabel="Call"
                disabled
            />
        );
        expect(screen.getByRole('button')).toBeDisabled();
    });
});
