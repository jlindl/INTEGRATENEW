import { LocationPage, locationMetadata } from "@/components/web-design/LocationPage";

export const metadata = locationMetadata("liverpool");

export default function Page() {
  return <LocationPage slug="liverpool" />;
}
