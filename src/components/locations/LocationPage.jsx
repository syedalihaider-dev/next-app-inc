import LocationHero from './LocationHero';
import LocationIntro from './LocationIntro';
import LocationShowcase from './LocationShowcase';
import LocationCapabilities from './LocationCapabilities';
import LocationFAQ from './LocationFAQ';
import LocationCTA from './LocationCTA';
import TechStackSection from '@/components/common/TechStackSection';
import ProcessSection from '@/components/home/ProcessSection';
import Testimonials from '@/components/common/Testimonials';
import ContactSection from '@/components/common/ContactSection';

const SITE_URL = 'https://www.nextappinc.com';

const STACK_DESCRIPTION =
    'NextApp Inc. employs the most robust and diverse technologies to ensure that every app we develop meets the highest standards of performance, scalability, and security. As perfection is what we aim for, our experts ensure our stack is built for efficiency and reliability.';

const buildSchema = (data) => ({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Service',
            name: `Mobile App Development in ${data.city}`,
            serviceType: 'Mobile App Development',
            description: data.metaDescription,
            url: `${SITE_URL}/${data.slug}`,
            provider: { '@type': 'Organization', name: 'NextApp Inc.', url: SITE_URL },
            areaServed: {
                '@type': 'City',
                name: data.city,
                containedInPlace: { '@type': 'State', name: data.region },
            },
        },
        {
            '@type': 'FAQPage',
            mainEntity: data.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer.join(' ') },
            })),
        },
    ],
});

const LocationPage = ({ data }) => (
    <main>
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema(data)) }}
        />

        <LocationHero city={data.city} {...data.hero} />
        <LocationIntro city={data.city} {...data.intro} />
        <LocationShowcase {...data.showcase} />
        <LocationCapabilities city={data.city} {...data.capabilities} />
        <TechStackSection
            title={<>Technology Stack for <br /><span>Custom Mobile Apps</span></>}
            description={STACK_DESCRIPTION}
        />
        <ProcessSection />
        <LocationFAQ city={data.city} faqs={data.faqs} />
        <Testimonials />
        <LocationCTA city={data.city} />
        <ContactSection
            heading={<>Let&rsquo;s <span>Breathe Life</span> To <br />Your <span>App Ideas</span></>}
        />
    </main>
);

export default LocationPage;
