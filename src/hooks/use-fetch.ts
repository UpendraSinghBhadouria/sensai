import { useState, useRef, useEffect, useCallback } from "react";
import { toast } from "sonner";

// eslint-disable-next-line
type AsyncFunction<T, A extends any[]> = (...args: A) => Promise<T>;

// eslint-disable-next-line
function useFetch<T, A extends any[]>(cb: AsyncFunction<T, A>, maxRetries = 3, retryDelay = 3000) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    const isMounted = useRef(false);

    useEffect(() => {
        isMounted.current = true;
        return () => {
            isMounted.current = false; // Cleanup on unmount
        };
    }, []);

    const fn = useCallback(async (...args: A) => {
        if (!isMounted.current) return;

        setLoading(true);
        setError(null);

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const response = await cb(...args);
                if (!isMounted.current) return;

                setData(response);
                setLoading(false);
                return; // ✅ Exit loop on success

            } catch (error: unknown) {
                if (!isMounted.current) return;

                const err = error instanceof Error ? error : new Error("An unknown error occurred");

                // Retry only on specific errors (customizable)
                const retryableErrors = ["404", "500", "429"];
                const shouldRetry = retryableErrors.some(code => err.message.includes(code));

                if (shouldRetry && attempt < maxRetries) {
                    console.warn(`Attempt ${attempt}: ${err.message}. Retrying in ${retryDelay}ms...`);
                    await new Promise(res => setTimeout(res, retryDelay));
                    continue;
                }

                setError(err);
                toast.error(err.message);
                break;
            }
        }

        if (isMounted.current) setLoading(false);
    }, [cb, maxRetries, retryDelay]);

    return { data, loading, error, fn, setData };
}

export default useFetch;
