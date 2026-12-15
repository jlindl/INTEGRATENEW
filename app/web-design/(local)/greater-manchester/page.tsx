import { LocationPage, locationMetadata } from "@/components/web-design/LocationPage";

export const metadata = locationMetadata("greater-manchester");

export default function Page() {
  return <LocationPage slug="greater-manchester" />;
}
