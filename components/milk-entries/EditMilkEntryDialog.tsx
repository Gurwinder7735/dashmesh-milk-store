"use client";

import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import { X } from "lucide-react";
import type { MilkEntry } from "@/types";
import { useTranslation } from "@/i18n";
import { MilkEntryForm } from "./MilkEntryForm";

interface EditMilkEntryDialogProps {
  entry: MilkEntry | null;
  onClose: () => void;
}

export function EditMilkEntryDialog({ entry, onClose }: EditMilkEntryDialogProps) {
  const { t } = useTranslation();

  return (
    <Dialog
      open={Boolean(entry)}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="edit-milk-entry-dialog-title"
    >
      <DialogTitle
        id="edit-milk-entry-dialog-title"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pt: 2.5,
          pb: 1,
          fontWeight: 700,
        }}
      >
        <span>{t("entries.editTitle")}</span>
        <IconButton onClick={onClose} aria-label={t("app.close")}>
          <X size={20} />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ px: { xs: 1.5, sm: 3 }, pb: 3 }}>
        {entry && (
          <MilkEntryForm
            editingEntry={entry}
            onSaved={onClose}
            onCancelEdit={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
