import { RechtstextSeite, rechtstextMetadata } from "@/features/rechtstexte";

export const metadata = rechtstextMetadata("support");

export default function Support() {
  return <RechtstextSeite name="support" />;
}
