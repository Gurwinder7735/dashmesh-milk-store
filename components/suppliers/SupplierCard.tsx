"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { ChevronRight, FileSpreadsheet, MapPin, Pencil, Phone, Plus, Trash2, User } from "lucide-react";
import type { Supplier } from "@/types";
import { useTranslation } from "@/i18n";

interface SupplierCardProps {
  supplier: Supplier;
  entryCount: number;
  onEdit: (supplier: Supplier) => void;
  onDelete: (supplier: Supplier) => void;
}

export function SupplierCard({
  supplier,
  entryCount,
  onEdit,
  onDelete,
}: SupplierCardProps) {
  const { t } = useTranslation();

  return (
    <Card sx={{ p: { xs: 2, sm: 2.5 } }}>
      <Box
        component={Link}
        href={`/suppliers/${supplier.id}`}
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 1.5,
          textDecoration: "none",
          color: "inherit",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, minWidth: 0 }}>
          <Box
            sx={{
              width: 46,
              height: 46,
              borderRadius: "14px",
              bgcolor: "#ECFDF5",
              color: "#0D6E4E",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              mt: 0.25,
            }}
          >
            <User size={22} />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "text.primary",
                wordBreak: "break-word",
              }}
            >
              {supplier.name}
            </Typography>

            <Stack spacing={0.5} sx={{ mt: 0.5 }}>
              {supplier.mobile && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "text.secondary" }}>
                  <Phone size={15} />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {supplier.mobile}
                  </Typography>
                </Box>
              )}
              {supplier.address && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "text.secondary" }}>
                  <MapPin size={15} />
                  <Typography variant="body2" sx={{ wordBreak: "break-word" }}>
                    {supplier.address}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, flexShrink: 0 }}>
          <Chip
            label={t("suppliers.entriesCount", { count: entryCount })}
            size="small"
            sx={{
              bgcolor: "#F1F5F9",
              color: "#334155",
              fontWeight: 600,
            }}
          />
          <ChevronRight size={20} color="#64748B" />
        </Box>
      </Box>

      <Divider sx={{ my: 1.75 }} />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          flexWrap: "wrap",
        }}
      >
        <Button
          component={Link}
          href={`/entries/new?supplierId=${supplier.id}`}
          variant="contained"
          size="medium"
          startIcon={<Plus size={18} />}
          sx={{ flex: { xs: "1 1 auto", sm: "0 0 auto" } }}
        >
          {t("suppliers.quickAddMilk")}
        </Button>

        <Button
          component={Link}
          href={`/suppliers/${supplier.id}?tab=bill`}
          variant="outlined"
          color="primary"
          size="medium"
          startIcon={<FileSpreadsheet size={17} />}
          sx={{ bgcolor: "#ECFDF5" }}
        >
          {t("reports.billButton")}
        </Button>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Button
            variant="outlined"
            color="primary"
            size="medium"
            startIcon={<Pencil size={17} />}
            onClick={() => onEdit(supplier)}
          >
            {t("suppliers.editAction")}
          </Button>
          <IconButton
            color="error"
            aria-label={t("suppliers.deleteAction")}
            onClick={() => onDelete(supplier)}
            sx={{
              border: "1px solid #FECACA",
              bgcolor: "#FEF2F2",
              borderRadius: "12px",
              "&:hover": { bgcolor: "#FEE2E2" },
            }}
          >
            <Trash2 size={19} />
          </IconButton>
        </Box>
      </Box>
    </Card>
  );
}
