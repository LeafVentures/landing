import { RechtstextSeite, rechtstextMetadata } from "@/features/rechtstexte";

export const metadata = rechtstextMetadata("datenschutzApp");

export default function DatenschutzApp() {
  return <RechtstextSeite name="datenschutzApp" />;
}
