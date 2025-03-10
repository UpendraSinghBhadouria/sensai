import { useState } from "react";
import { toast } from "sonner";

// eslint-disable-next-line
type AsyncFunction<T, A extends any[]> = (...args: A) => Promise<T>;

// eslint-disable-next-line
function useFetch<T, A extends any[]>(cb: AsyncFunction<T, A>) {
    const [data, setData] = useState<T | undefined>(undefined);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    const fn = async (...args: A) => {
        setLoading(true);
        setError(null);

        try {
            const response = await cb(...args);
            setData(response);
        } catch (error) {
            setError(error as Error);
            toast.error((error as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return { data, loading, error, fn, setData };
}

export default useFetch;
