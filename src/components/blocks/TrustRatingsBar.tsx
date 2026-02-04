'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { RATINGS } from '@/lib/constants';
import { Container } from '../layout/Container';

// ═══════════════════════════════════════════════════════════════════
// TRUST RATINGS BAR — Platform Reviews Section
// Shows aggregate rating + individual platform ratings
// ═══════════════════════════════════════════════════════════════════

// Facebook Icon
const FacebookIcon = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="20" fill="#1877F2" />
        <path
            d="M27.5 20C27.5 15.8579 24.1421 12.5 20 12.5C15.8579 12.5 12.5 15.8579 12.5 20C12.5 23.7455 15.2254 26.8325 18.8281 27.4062V22.3438H16.7969V20H18.8281V18.2188C18.8281 16.2146 20.0146 15.1172 21.8438 15.1172C22.7188 15.1172 23.6328 15.2734 23.6328 15.2734V17.25H22.625C21.6328 17.25 21.3281 17.8672 21.3281 18.5V20H23.5391L23.1875 22.3438H21.3281V27.4062C24.7746 26.8325 27.5 23.7455 27.5 20Z"
            fill="white"
        />
    </svg>
);

// Google Icon
const GoogleIcon = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M36.3636 20.4545C36.3636 19.0909 36.2424 18.0909 35.9697 17.0455H20V23.2727H29.3333C29.1212 24.8182 28.1212 27.0909 25.9394 28.6364L25.9091 28.8409L30.9091 32.6818L31.2424 32.7273C34.4545 29.7273 36.3636 25.4545 36.3636 20.4545Z"
            fill="#4285F4"
        />
        <path
            d="M20 36.3636C24.4545 36.3636 28.1818 34.9091 31.2424 32.7273L25.9394 28.6364C24.4545 29.6364 22.4848 30.3636 20 30.3636C15.6667 30.3636 11.9697 27.3636 10.5758 23.2727L10.3788 23.2909L5.18182 27.2727L5.12121 27.4545C8.06061 33.2727 13.5758 36.3636 20 36.3636Z"
            fill="#34A853"
        />
        <path
            d="M10.5758 23.2727C10.2424 22.2273 10.0303 21.1364 10.0303 20C10.0303 18.8636 10.2424 17.7727 10.5455 16.7273L10.5303 16.5091L5.27273 12.4545L5.12121 12.5455C3.9697 14.8182 3.33333 17.3636 3.33333 20C3.33333 22.6364 3.9697 25.1818 5.12121 27.4545L10.5758 23.2727Z"
            fill="#FBBC05"
        />
        <path
            d="M20 9.63636C23.0909 9.63636 25.1818 10.9545 26.3636 12.0455L31.3636 7.18182C28.1515 4.18182 24.4545 2.36364 20 2.36364C13.5758 2.36364 8.06061 5.45455 5.12121 11.2727L10.5455 15.4545C11.9697 11.3636 15.6667 9.63636 20 9.63636Z"
            fill="#EB4335"
        />
    </svg>
);

// Yelp Icon
const YelpIcon = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M17.5 8.33333C17.5 7.41286 18.2462 6.66667 19.1667 6.66667H20.8333C21.7538 6.66667 22.5 7.41286 22.5 8.33333V18.3333C22.5 19.2538 21.7538 20 20.8333 20H19.1667C18.2462 20 17.5 19.2538 17.5 18.3333V8.33333Z"
            fill="#FF1A1A"
        />
        <path
            d="M16.6667 22.5C17.1269 21.7039 18.1426 21.4328 18.9387 21.8929L20.3868 22.7291C21.1829 23.1892 21.454 24.2049 20.9939 25.001L16.6606 32.501C16.2005 33.2971 15.1848 33.5682 14.3887 33.1081L12.9406 32.2719C12.1445 31.8118 11.8734 30.7961 12.3335 30L16.6667 22.5Z"
            fill="#FF1A1A"
        />
        <path
            d="M23.3333 22.5C22.8732 21.7039 21.8575 21.4328 21.0614 21.8929L19.6133 22.7291C18.8172 23.1892 18.5461 24.2049 19.0062 25.001L23.3395 32.501C23.7996 33.2971 24.8153 33.5682 25.6114 33.1081L27.0595 32.2719C27.8556 31.8118 28.1267 30.7961 27.6666 30L23.3333 22.5Z"
            fill="#FF1A1A"
        />
        <path
            d="M12.5 25C12.5 25.9205 11.7538 26.6667 10.8333 26.6667H9.16667C8.24619 26.6667 7.5 25.9205 7.5 25V23.3333C7.5 22.4129 8.24619 21.6667 9.16667 21.6667H10.8333C11.7538 21.6667 12.5 22.4129 12.5 23.3333V25Z"
            fill="#FF1A1A"
        />
        <path
            d="M27.5 25C27.5 25.9205 28.2462 26.6667 29.1667 26.6667H30.8333C31.7538 26.6667 32.5 25.9205 32.5 25V23.3333C32.5 22.4129 31.7538 21.6667 30.8333 21.6667H29.1667C28.2462 21.6667 27.5 22.4129 27.5 23.3333V25Z"
            fill="#FF1A1A"
        />
    </svg>
);

const platforms = [
    {
        name: 'Facebook',
        icon: FacebookIcon,
        rating: RATINGS.facebook.rating,
        count: RATINGS.facebook.count,
    },
    {
        name: 'Google',
        icon: GoogleIcon,
        rating: RATINGS.google.rating,
        count: RATINGS.google.count,
    },
    {
        name: 'Yelp',
        icon: YelpIcon,
        rating: RATINGS.yelp.rating,
        count: RATINGS.yelp.count,
    },
];

export function TrustRatingsBar() {
    return (
        <section className="bg-[#FEFEFE] border-b border-[rgba(0,0,0,0.08)]">
            <Container size="xl">
                <div className="py-12 md:py-16 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
                    {/* Left - Aggregate Rating */}
                    <div className="flex items-center gap-5 flex-shrink-0">
                        <span className="font-heading text-6xl md:text-7xl lg:text-8xl text-[#060606] leading-none">
                            {RATINGS.aggregate}
                        </span>
                        <div className="text-[#060606]">
                            <div className="text-lg md:text-xl font-medium leading-tight">
                                Average Trust Rating Among Our
                            </div>
                            <div className="text-lg md:text-xl font-medium">
                                Customers
                            </div>
                        </div>
                    </div>

                    {/* Right - Platform Cards */}
                    <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-14">
                        {platforms.map((platform) => {
                            const Icon = platform.icon;
                            return (
                                <div key={platform.name} className="flex items-center gap-4">
                                    <Icon />
                                    <div>
                                        <div className="font-semibold text-[#060606] text-lg">
                                            {platform.name}
                                        </div>
                                        <div className="flex items-center gap-0.5 my-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={16}
                                                    className="fill-orange-500 text-orange-500"
                                                />
                                            ))}
                                        </div>
                                        <div className="text-sm text-[#060606]/60 underline underline-offset-2 cursor-pointer hover:text-[#060606]/80 transition-colors">
                                            {platform.rating} Rating from {platform.count.toLocaleString()} Reviews
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </section>
    );
}

export default TrustRatingsBar;
