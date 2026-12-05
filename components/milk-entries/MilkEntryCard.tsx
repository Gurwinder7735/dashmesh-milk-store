"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { Moon, Pencil, Sun, Trash2 } from "lucide-react";
import type { MilkEntry } from "@/types";
import { useTranslation } from "@/i18n";
import { formatDisplayDate } from "@/lib/date";
import { formatQuantity } from "@/lib/quantity";

interface MilkEntryCardProps {
  entry: MilkEntry;
  supplierName: string;
  onEdit?: (entry: MilkEntry) => void;
  onDelete?: (entry: MilkEntry) => void;
  showSupplierName?: boolean;
}

export function MilkEntryCard({
  entry,
  supplierName,
  onEdit,
  onDelete,
  showSupplierName = true,
}: MilkEntryCardProps) {
  const { t, language, getSessionLabel, getMilkTypeLabel } = useTranslation();

  const isMorning = entry.session === "MORNING";
  const isCow = entry.milkType === "COW";

  return (
    <Card sx={{ p: { xs: 2, sm: 2.25 } }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Box sx={{ minWidth: 0, flex: 1 }}>
          {showSupplierName && (
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "text.primary",
                wordBreak: "break-word",
                mb: 0.25,
              }}
            >
              {supplierName}
            </Typography>
          )}
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
            {formatDisplayDate(entry.date, language)}
          </Typography>
        </Box>

        <Box sx={{ textAlign: "right", flexShrink: 0 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              color: "#0D6E4E",
              fontSize: { xs: "1.1rem", sm: "1.2rem" },
            }}
          >
            {formatQuantity(entry.quantityGrams, language)}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 700,
              color: "#B45309",
              bgcolor: "#FEF3C7",
              px: 1,
              py: 0.2,
              borderRadius: "8px",
              display: "inline-block",
              mt: 0.4,
              fontSize: "0.85rem",
            }}
          >
            {t("milk.fat")}: {entry.fat}
            {t("milk.fatSymbol")}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          mt: 1.5,
          pt: 1.25,
          borderTop: "1px solid #F1F5F9",
          flexWrap: "wrap",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
          <Chip
            icon={isMorning ? <Sun size={15} /> : <Moon size={15} />}
            label={getSessionLabel(entry.session)}
            size="small"
            sx={{
              bgcolor: isMorning ? "#FEF3C7" : "#EDE9FE",
              color: isMorning ? "#92400E" : "#5B21B6",
              "& .MuiChip-icon": {
                color: isMorning ? "#D97706" : "#6D28D9",
              },
            }}
          />
          <Chip
            label={getMilkTypeLabel(entry.milkType)}
            size="small"
            sx={{
              bgcolor: isCow ? "#E0F2FE" : "#ECFDF5",
              color: isCow ? "#075985" : "#065F46",
            }}
          />
        </Box>

        {(onEdit || onDelete) && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            {onEdit && (
              <IconButton
                size="small"
                color="primary"
                aria-label={t("app.edit")}
                onClick={() => onEdit(entry)}
                sx={{
                  minWidth: 42,
                  minHeight: 42,
                  bgcolor: "#ECFDF5",
                  borderRadius: "10px",
                }}
              >
                <Pencil size={18} />
              </IconButton>
            )}
            {onDelete && (
              <IconButton
                size="small"
                color="error"
                aria-label={t("app.delete")}
                onClick={() => onDelete(entry)}
                sx={{
                  minWidth: 42,
                  minHeight: 42,
                  bgcolor: "#FEF2F2",
                  borderRadius: "10px",
                }}
              >
                <Trash2 size={18} />
              </IconButton>
            )}
          </Box>
        )}
      </Box>
    </Card>
  );
}
