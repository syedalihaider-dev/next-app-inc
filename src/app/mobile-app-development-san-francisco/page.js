import LocationPage from '@/components/locations/LocationPage';
import { buildLocationMetadata } from '@/components/locations/locationMetadata';
import sanFrancisco from '@/data/location-pages/san-francisco';

export const metadata = buildLocationMetadata(sanFrancisco);

export default function Page() {
    return <LocationPage data={sanFrancisco} />;
}
