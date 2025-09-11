
"use client";

import Link from "next/link";

const WhatsAppButton = () => {
    //
    // HOW TO ADD YOUR PHONE NUMBER:
    // 1. Replace the placeholder number "919811063030" with your own WhatsApp number.
    // 2. Make sure to include the country code without any leading '+' or '00'. For example, for a US number, it would be "14155552671".
    //
    const phoneNumber = "919873355999";
    
    // You can also customize the pre-filled message if you'd like.
    const message = "Hello! I'm interested in your products.";

    const whatsappUrl = `https://wa.me/${919873355999}?text=${encodeURIComponent(message)}`;

    return (
        <Link href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
            <div className="fixed bottom-5 right-5 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-transform hover:scale-110">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                    className="w-7 h-7 text-white"
                    fill="currentColor"
                >
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-82.3 0-148.8 66.5-148.8 148.8 0 26.3 6.8 51.2 19.1 73.3L32 480l117.7-30.9c20.5 11.3 43.8 18.2 68.2 18.2h.1c82.3 0 148.8-66.5 148.8-148.8 0-59.3-23.1-115.1-65.1-157.1zM223.9 439.2c-23.2 0-45.4-6.4-65.3-18.4l-4.7-2.8-48.6 12.8 13-47.4-3.1-4.9c-13.2-20.9-20.2-45.2-20.2-70.9 0-66.3 53.9-120.2 120.2-120.2 32.2 0 62.4 12.5 85 35.1 22.6 22.6 35.1 52.8 35.1 85 0 66.3-53.9 120.2-120.2 120.2zM325.2 295.3c-6.2-3.1-36.9-18.2-42.6-20.3-5.7-2.1-9.9-3.1-14.1 3.1-4.2 6.2-16.2 20.3-19.9 24.5-3.7 4.2-7.4 4.7-13.6 1.6-6.2-3.1-26.2-9.6-49.9-30.8-18.5-16.5-31-36.9-34.7-43.1-3.7-6.2-.4-9.6 2.7-12.7 2.8-2.8 6.2-7.4 9.3-11.1 3.1-3.7 4.2-6.2 6.2-10.4 2.1-4.2.1-7.8-1.5-10.9-1.6-3.1-14.1-33.9-19.3-46.4-5.2-12.5-10.4-10.9-14.1-10.9-3.7 0-7.8 0-12 .1-4.2 0-10.9 1.6-16.6 7.8-5.7 6.2-21.8 21.3-21.8 52s22.3 60.2 25.4 64.4c3.1 4.2 43.9 66.9 106.6 93.7 14.9 6.5 26.5 10.4 35.7 13.5 9.2 3.1 17.6 2.6 24.2 1.6 7.4-1.1 22.9-9.4 26.2-18.3 3.2-8.9 3.2-16.5 2.1-18.3-1.1-1.8-4.2-3.1-8.4-5.2z" />
                </svg>
            </div>
        </Link>
    );
};

export default WhatsAppButton;
