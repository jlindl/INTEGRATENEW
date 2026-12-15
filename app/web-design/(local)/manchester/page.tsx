import { LocationPage, locationMetadata } from "@/components/web-design/LocationPage";

export const metadata = locationMetadata("manchester");

export default function Page() {
  return <LocationPage slug="manchester" />;
}
