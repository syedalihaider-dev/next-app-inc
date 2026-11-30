import LocationPage from '@/components/locations/LocationPage';
import { buildLocationMetadata } from '@/components/locations/locationMetadata';
import dallas from '@/data/location-pages/dallas';

export const metadata = buildLocationMetadata(dallas);

export default function Page() {
    return <LocationPage data={dallas} />;
}
