// Builds per-city metadata for the location landing pages.
const SITE_NAME = 'NextApp Inc.';

export function buildLocationMetadata(data) {
    const path = `/${data.slug}`;
    return {
        title: data.metaTitle,
        description: data.metaDescription,
        alternates: { canonical: path },
        openGraph: {
            type: 'website',
            url: path,
            siteName: SITE_NAME,
            locale: 'en_US',
            title: data.metaTitle,
            description: data.metaDescription,
        },
        twitter: {
            card: 'summary',
            title: data.metaTitle,
            description: data.metaDescription,
        },
    };
}
