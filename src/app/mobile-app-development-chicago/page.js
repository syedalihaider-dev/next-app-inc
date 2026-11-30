import LocationPage from '@/components/locations/LocationPage';
import { buildLocationMetadata } from '@/components/locations/locationMetadata';
import chicago from '@/data/location-pages/chicago';

export const metadata = buildLocationMetadata(chicago);

export default function Page() {
    return <LocationPage data={chicago} />;
}
