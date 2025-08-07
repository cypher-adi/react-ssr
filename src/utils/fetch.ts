// Fetch Utility Function
export async function fetchData<T>(
    url: string,
    options?: RequestInit
): Promise<T> {
        const response = await fetch(url, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...(options?.headers || {}),
            },
        });

        if (!response.ok) {
            throw new Error(
                `HTTP error! Status: ${response.status}, Message: ${response.statusText}`
            );
        }

    return await response.json();
}