
const GOOGLE_BOOKS_API =
    "https://www.googleapis.com/books/v1/volumes";

const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;

// Convert Google Books data into BookEase format
export const formatGoogleBook = (item) => {
    const info = item.volumeInfo || {};

    const image =
        info.imageLinks?.thumbnail ||
        info.imageLinks?.smallThumbnail ||
        "";

    return {
        id: `google-${item.id}`,
        title: info.title || "Unknown Title",
        author: info.authors?.join(", ") || "Unknown Author",
        image: image.replace("http://", "https://"),

        // Show actual rating or null if rating is unavailable
        rating: info.averageRating ?? null,

        genre: info.categories?.[0] || "General",
        year: info.publishedDate?.slice(0, 4) || "",
        pages: info.pageCount || 0,

        summary: (info.description || "No description available.")
            .replace(/<[^>]*>/g, " ")
            .replace(/\s+/g, " ")
            .trim(),

        source: "google",
    };
};

// Search books
export const searchGoogleBooks = async (
    query = "subject:fiction",
    startIndex = 0
) => {
    const params = new URLSearchParams({
        q: query,
        maxResults: "20",
        startIndex: String(startIndex),
        printType: "books",
        orderBy: "relevance",
        key: API_KEY || "",
    });

    const response = await fetch(
        `${GOOGLE_BOOKS_API}?${params.toString()}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error?.message || "Unable to fetch books."
        );
    }

    return {
        books: (data.items || [])
            .filter((item) => item.id && item.volumeInfo?.title)
            .map(formatGoogleBook),
        totalItems: data.totalItems || 0,
    };
};

// Get one book by ID
export const getGoogleBookById = async (id) => {
    const googleId = id.replace("google-", "");

    const params = new URLSearchParams();

    if (API_KEY) {
        params.set("key", API_KEY);
    }

    const response = await fetch(
        `${GOOGLE_BOOKS_API}/${encodeURIComponent(googleId)}?${params}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error?.message || "Book details could not be loaded."
        );
    }

    return formatGoogleBook(data);
};
