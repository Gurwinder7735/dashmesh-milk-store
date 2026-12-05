"use client";

import { Suspense } from "react";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useSearchParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { MilkEntryForm } from "@/components/milk-entries/MilkEntryForm";
import { useTranslation } from "@/i18n";

function NewMilkEntryContent() {
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const supplierId = searchParams.get("supplierId") ?? "";

  return (
    <Stack spacing={2.5}>
      <Typography variant="h5" sx={{ fontWeight: 800 }}>
        {t("entries.addTitle")}
      </Typography>
      <MilkEntryForm initialSupplierId={supplierId} />
    </Stack>
  );
}

export default function NewMilkEntryPage() {
  return (
    <AppShell>
      <Suspense
        fallback={
          <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
            <CircularProgress sx={{ color: "#0D6E4E" }} />
          </Box>
        }
      >
        <NewMilkEntryContent />
      </Suspense>
    </AppShell>
  );
}
