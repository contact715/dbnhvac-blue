import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Card, StatCard, FeatureCard, ServiceCard, ReviewCard } from './Card';
import { Shield } from 'lucide-react';

describe('Card', () => {
    it('renders children content', () => {
        render(<Card>Card Content</Card>);
        expect(screen.getByText('Card Content')).toBeInTheDocument();
    });

    it('renders as a div element', () => {
        const { container } = render(<Card>Default Card</Card>);
        // With framer-motion mock, motion.div becomes regular div
        expect(container.firstChild?.nodeName).toBe('DIV');
    });

    it('renders elevated variant', () => {
        render(<Card variant="elevated">Elevated Card</Card>);
        expect(screen.getByText('Elevated Card')).toBeInTheDocument();
    });

    it('renders interactive variant', () => {
        render(<Card variant="interactive">Interactive Card</Card>);
        expect(screen.getByText('Interactive Card')).toBeInTheDocument();
    });

    it('calls onClick when clicked', () => {
        const handleClick = vi.fn();
        render(<Card onClick={handleClick}>Clickable Card</Card>);
        fireEvent.click(screen.getByText('Clickable Card'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('renders with custom className', () => {
        render(<Card className="custom-class">Styled Card</Card>);
        expect(screen.getByText('Styled Card')).toBeInTheDocument();
    });

    it('renders with accent prop', () => {
        render(<Card accent="primary">Primary Accent</Card>);
        expect(screen.getByText('Primary Accent')).toBeInTheDocument();
    });

    it('renders with padding prop', () => {
        render(<Card padding="lg">Large Padding</Card>);
        expect(screen.getByText('Large Padding')).toBeInTheDocument();
    });
});

describe('StatCard', () => {
    it('renders value and label', () => {
        render(<StatCard value="100" label="Total Items" />);
        expect(screen.getByText('100')).toBeInTheDocument();
        expect(screen.getByText('Total Items')).toBeInTheDocument();
    });

    it('renders value with suffix', () => {
        render(<StatCard value="24" label="Response Time" suffix="/7" />);
        expect(screen.getByText(/24\/7/)).toBeInTheDocument();
    });

    it('renders icon when provided', () => {
        render(
            <StatCard
                value="50"
                label="Projects"
                icon={<Shield data-testid="stat-icon" />}
            />
        );
        expect(screen.getByTestId('stat-icon')).toBeInTheDocument();
    });

    it('applies accent styling', () => {
        const { container } = render(
            <StatCard value="99" label="Percent" accent="accent" />
        );
        expect(container.firstChild).toHaveClass('border-l-4');
    });
});

describe('FeatureCard', () => {
    it('renders title and description', () => {
        render(
            <FeatureCard
                title="Feature Title"
                description="Feature description text"
            />
        );
        expect(screen.getByText('Feature Title')).toBeInTheDocument();
        expect(screen.getByText('Feature description text')).toBeInTheDocument();
    });

    it('renders icon when provided', () => {
        render(
            <FeatureCard
                title="Feature"
                description="Description"
                icon={<Shield data-testid="feature-icon" />}
            />
        );
        expect(screen.getByTestId('feature-icon')).toBeInTheDocument();
    });

    it('has interactive variant by default', () => {
        const { container } = render(
            <FeatureCard title="Feature" description="Description" />
        );
        expect(container.firstChild).toHaveClass('cursor-pointer');
    });
});

describe('ServiceCard', () => {
    const defaultProps = {
        title: 'AC Repair',
        description: 'Fast and reliable AC repair services',
        features: ['24/7 Service', 'Same-day repairs', 'All brands'],
    };

    it('renders title and description', () => {
        render(<ServiceCard {...defaultProps} />);
        expect(screen.getByText('AC Repair')).toBeInTheDocument();
        expect(screen.getByText('Fast and reliable AC repair services')).toBeInTheDocument();
    });

    it('renders all features', () => {
        render(<ServiceCard {...defaultProps} />);
        expect(screen.getByText('24/7 Service')).toBeInTheDocument();
        expect(screen.getByText('Same-day repairs')).toBeInTheDocument();
        expect(screen.getByText('All brands')).toBeInTheDocument();
    });

    it('renders icon when provided', () => {
        render(
            <ServiceCard
                {...defaultProps}
                icon={<Shield data-testid="service-icon" />}
            />
        );
        expect(screen.getByTestId('service-icon')).toBeInTheDocument();
    });

    it('has accent styling', () => {
        const { container } = render(<ServiceCard {...defaultProps} />);
        expect(container.firstChild).toHaveClass('border-l-4');
    });
});

describe('ReviewCard', () => {
    const defaultProps = {
        name: 'John Doe',
        location: 'Manhattan, NY',
        rating: 5,
        text: 'Excellent service! Highly recommend.',
        source: 'Google',
    };

    it('renders reviewer name and location', () => {
        render(<ReviewCard {...defaultProps} />);
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('Manhattan, NY')).toBeInTheDocument();
    });

    it('renders review text in quotes', () => {
        render(<ReviewCard {...defaultProps} />);
        expect(screen.getByText(/"Excellent service! Highly recommend."/)).toBeInTheDocument();
    });

    it('renders correct number of filled stars', () => {
        const { container } = render(<ReviewCard {...defaultProps} rating={4} />);
        const stars = container.querySelectorAll('svg');
        const filledStars = Array.from(stars).filter(star =>
            star.classList.contains('text-[#c5a059]')
        );
        expect(filledStars).toHaveLength(4);
    });

    it('shows verified badge by default', () => {
        render(<ReviewCard {...defaultProps} />);
        expect(screen.getByText('Verified')).toBeInTheDocument();
    });

    it('hides verified badge when verified is false', () => {
        render(<ReviewCard {...defaultProps} verified={false} />);
        expect(screen.queryByText('Verified')).not.toBeInTheDocument();
    });

    it('renders project when provided', () => {
        render(<ReviewCard {...defaultProps} project="AC Installation" />);
        expect(screen.getByText('AC Installation')).toBeInTheDocument();
    });

    it('shows source', () => {
        render(<ReviewCard {...defaultProps} />);
        expect(screen.getByText('via Google')).toBeInTheDocument();
    });
});
