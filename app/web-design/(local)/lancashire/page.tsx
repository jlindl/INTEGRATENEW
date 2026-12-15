import { LocationPage, locationMetadata } from "@/components/web-design/LocationPage";

export const metadata = locationMetadata("lancashire");

export default function Page() {
  return <LocationPage slug="lancashire" />;
}
