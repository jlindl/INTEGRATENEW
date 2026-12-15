import { LocationPage, locationMetadata } from "@/components/web-design/LocationPage";

export const metadata = locationMetadata("merseyside");

export default function Page() {
  return <LocationPage slug="merseyside" />;
}
