import LocationPage from '@/components/locations/LocationPage';
import { buildLocationMetadata } from '@/components/locations/locationMetadata';
import losAngeles from '@/data/location-pages/los-angeles';

export const metadata = buildLocationMetadata(losAngeles);

export default function Page() {
    return <LocationPage data={losAngeles} />;
}
