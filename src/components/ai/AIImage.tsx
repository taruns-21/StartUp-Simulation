"use client";

import Image from "next/image";

interface AIImageProps {
    prompt: string;
    fallback: string;
    alt: string;
    className?: string;
}

/**
 * AIImage component - Future-ready image placeholder
 * Can be extended to call AI image generation APIs
 */
export function AIImage({ prompt, fallback, alt, className = "" }: AIImageProps) {
    // For now, use fallback/placeholder
    // Later: integrate with AI image generation API

    const placeholderUrl = fallback || `https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop`;

    return (
        <div className={`relative overflow-hidden ${className}`}>
            <Image
                src={placeholderUrl}
                alt={alt}
                fill
                className="object-cover"
                loading="lazy"
                // Store prompt for future AI generation
                data-ai-prompt={prompt}
            />
        </div>
    );
}

export default AIImage;
