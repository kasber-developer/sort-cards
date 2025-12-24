'use client'; // Энэ мөр үүнийг Client Component болгоно

import dynamic from 'next/dynamic';

// GoogleStyleSnow-г энд dynamic-аар дуудна
const GoogleStyleSnow = dynamic(() => import('./GoogleStyleSnow'), {
    ssr: false, // Server side дээр рендер хийхгүй (SEO-д аюулгүй, алдаа гарахгүй)
});

export default function SnowWrapper() {
    return <GoogleStyleSnow />;
}