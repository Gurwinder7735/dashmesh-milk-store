"use client";

import { Suspense } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { SupplierDetailView } from "@/components/suppliers/SupplierDetailView";

function SupplierDetailContent() {
  const params = useParams<{ id: string }>();
  const supplierId = typeof params?.id === "string" ? params.id : "";
  return <SupplierDetailView supplierId={supplierId} />;
}

export default function SupplierDetailPage() {
  return (
    <AppShell>
      <Suspense
        fallback={
          <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
            <CircularProgress sx={{ color: "#0D6E4E" }} />
          </Box>
        }
      >
        <SupplierDetailContent />
      </Suspense>
    </AppShell>
  );
}
