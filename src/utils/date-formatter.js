export function formatDate(dateString, language = 'id') {
    const date = new Date(dateString);
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    };

    return date.toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', options);
}