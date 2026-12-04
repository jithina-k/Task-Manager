
export async function getDailyQuote() {
    try {
        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        return {
            quote: data.quote,
            author: data.author
        };

    } catch (error) {
        console.error("Error fetching quote:", error);

        return {
            quote: "Believe in yourself and keep learning.",
            author: "Unknown"
        };
    }
}
