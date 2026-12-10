import { permanentRedirect } from "next/navigation";

// The site lives at /; keep old /ui links working.
const page = () => permanentRedirect("/");

export default page;
