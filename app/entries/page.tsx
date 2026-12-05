import { AppShell } from "@/components/layout/AppShell";
import { MilkEntriesView } from "@/components/milk-entries/MilkEntriesView";

export default function EntriesPage() {
  return (
    <AppShell>
      <MilkEntriesView />
    </AppShell>
  );
}
