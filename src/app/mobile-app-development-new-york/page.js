import LocationPage from '@/components/locations/LocationPage';
import { buildLocationMetadata } from '@/components/locations/locationMetadata';
import newYork from '@/data/location-pages/new-york';

export const metadata = buildLocationMetadata(newYork);

export default function Page() {
    return <LocationPage data={newYork} />;
}
