
import { useState, useEffect, RefObject } from 'react';

interface ObserverOptions {
    root?: Element | null;
    rootMargin?: string;
    threshold?: number | number[];
}

export const useIntersectionObserver = (
    ref: RefObject<Element>,
    options: ObserverOptions
): boolean => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(([entry]) => {
            // Update state when element's intersection status changes
            if (entry.isIntersecting) {
                setIsVisible(true);
                // No need to observe anymore after it has become visible
                observer.unobserve(element);
            }
        }, options);

        observer.observe(element);

        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ref, options.threshold, options.root, options.rootMargin]);

    return isVisible;
};
