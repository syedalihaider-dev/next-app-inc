import LocationPage from '@/components/locations/LocationPage';
import { buildLocationMetadata } from '@/components/locations/locationMetadata';
import houston from '@/data/location-pages/houston';

export const metadata = buildLocationMetadata(houston);

export default function Page() {
    return <LocationPage data={houston} />;
}
