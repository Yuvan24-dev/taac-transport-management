import { redirect } from "next/navigation";

// Legacy entry point: all transport features now live inside the original app shell.
export default function LegacyTransportEntry() {
  redirect("/");
}
