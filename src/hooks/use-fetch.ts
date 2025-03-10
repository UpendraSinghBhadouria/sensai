import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";

// eslint-disable-next-line
type AsyncFunction<T, A extends any[]> = (...args: A) => Promise<T>;

// eslint-disable-next-line
function useFetch<T, A extends any[]>(cb: AsyncFunction<T, A>, maxRetries = 3, retryDelay = 3000) {
    const [data, setData] = useState<T | undefined>(undefined);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    const isMounted = useRef(true);

    useEffect(() => {
        isMounted.current = true;
        return () => {
            isMounted.current = false; // Prevents state updates if component unmounts
        };
    }, []);

    const fn = async (...args: A) => {
        setLoading(true);
        setError(null);

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const response = await cb(...args);

                if (isMounted.current) {
                    setData(response);
                    return; // ✅ Successful request, exit retry loop
                }

                // eslint-disable-next-line
            } catch (error: any) {
                if (!isMounted.current) return;

                if (error instanceof Error && error.message.includes("404")) {
                    console.warn(`Attempt ${attempt}: API returned 404. Retrying in ${retryDelay}ms...`);
                    if (attempt < maxRetries) {
                        await new Promise((resolve) => setTimeout(resolve, retryDelay));
                        continue; // Retry again
                    }
                }

                // If all retries fail or if it's not a 404 error, set error state
                const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
                setError(error instanceof Error ? error : new Error(errorMessage));
                toast.error(errorMessage);
                break;
            }
        }

        if (isMounted.current) {
            setLoading(false);
        }
    };

    return { data, loading, error, fn, setData };
}

export default useFetch;