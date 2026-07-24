import { getApplications, getSavedJobs } from "@/lib/jobs";
import { getSessionId } from "@/lib/session";
import { SavedPage } from "@/components/saved-page";

export const metadata = {
  title: "Saved & Applications — Lean In Jobs",
};

export default async function SavedRoute({
  searchParams,
}: PageProps<"/saved">) {
  const { tab } = await searchParams;
  const sessionId = await getSessionId();
  const [savedJobs, applications] = await Promise.all([
    getSavedJobs(sessionId),
    getApplications(sessionId),
  ]);

  const initialTab = tab === "applications" ? "applications" : "saved";

  return (
    <SavedPage
      savedJobs={savedJobs}
      applications={applications}
      initialTab={initialTab}
    />
  );
}
