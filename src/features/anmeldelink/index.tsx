import { Anmeldelink } from "./anmeldelink";

/**
 * Nimmt den Link aus der Adresse, noch bevor Next startet. Next merkt sich die Adresse beim Start, schreibt sie später
 * in den Verlauf zurück und schickt Server Actions (Newsletter im Fußbereich) dorthin; mit einem Effekt wäre es zu spät.
 */
const linkEntnehmen = `window.anmeldelink={search:location.search,hash:location.hash};if(location.search||location.hash)history.replaceState(null,"",location.pathname)`;

/** Fallback für Links aus Auth-Mails, wenn die App nicht installiert ist. Tokens bleiben im Browser. */
export function AnmeldelinkSeite() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: linkEntnehmen }} />
      <Anmeldelink />
    </>
  );
}
