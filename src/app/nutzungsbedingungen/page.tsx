import { RechtstextSeite, rechtstextMetadata } from "@/features/rechtstexte";

export const metadata = rechtstextMetadata("nutzungsbedingungen");

export default function Nutzungsbedingungen() {
  return <RechtstextSeite name="nutzungsbedingungen" />;
}
