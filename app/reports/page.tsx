import { AppShell } from "@/components/layout/AppShell";
import { SavedReportsView } from "@/components/reports/SavedReportsView";

export default function ReportsPage() {
  return (
    <AppShell>
      <SavedReportsView />
    </AppShell>
  );
}
