import { permanentRedirect } from "next/navigation";

/** The postcode finder has been retired; quotes now come through the short form on every page. */
export default function FindPage() {
  permanentRedirect("/contact#quote");
}
