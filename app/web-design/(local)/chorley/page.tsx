import { LocationPage, locationMetadata } from "@/components/web-design/LocationPage";

export const metadata = locationMetadata("chorley");

export default function Page() {
  return <LocationPage slug="chorley" />;
}
