import { RechtstextSeite, rechtstextMetadata } from "@/features/rechtstexte";

export const metadata = rechtstextMetadata("datenschutzWebsite");

export default function DatenschutzWebsite() {
  return <RechtstextSeite name="datenschutzWebsite" />;
}
