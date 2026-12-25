import { RechtstextSeite, rechtstextMetadata } from "@/features/rechtstexte";

export const metadata = rechtstextMetadata("impressum");

export default function Impressum() {
  return <RechtstextSeite name="impressum" />;
}
