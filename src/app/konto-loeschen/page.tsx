import { RechtstextSeite, rechtstextMetadata } from "@/features/rechtstexte";

export const metadata = rechtstextMetadata("kontoLoeschen");

export default function KontoLoeschen() {
  return <RechtstextSeite name="kontoLoeschen" />;
}
