import { permanentRedirect } from "next/navigation";

// Old /projects links land on the homepage's projects.
const page = () => permanentRedirect("/#projects");

export default page;
