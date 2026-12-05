"use client";

import { useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import { X } from "lucide-react";
import type { Supplier } from "@/types";
import { useTranslation } from "@/i18n";
import { createSupplierSchema, type SupplierFormValues } from "@/lib/validation";

interface SupplierFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: SupplierFormValues) => void;
  initialSupplier?: Supplier | null;
}

export function SupplierFormDialog({
  open,
  onClose,
  onSubmit,
  initialSupplier,
}: SupplierFormDialogProps) {
  const { t, language } = useTranslation();

  const schema = useMemo(() => createSupplierSchema(language), [language]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SupplierFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      mobile: "",
      address: "",
      notes: "",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: initialSupplier?.name ?? "",
        mobile: initialSupplier?.mobile ?? "",
        address: initialSupplier?.address ?? "",
        notes: initialSupplier?.notes ?? "",
      });
    }
  }, [initialSupplier, open, reset]);

  const isEdit = Boolean(initialSupplier);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="supplier-form-dialog-title"
    >
      <DialogTitle
        id="supplier-form-dialog-title"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pt: 2.5,
          pb: 1.5,
          fontWeight: 700,
        }}
      >
        <span>{isEdit ? t("suppliers.editTitle") : t("suppliers.addTitle")}</span>
        <IconButton onClick={onClose} aria-label={t("app.close")}>
          <X size={20} />
        </IconButton>
      </DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <DialogContent sx={{ pt: 1 }}>
          <Stack spacing={2.5}>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={t("suppliers.nameLabel")}
                  placeholder={t("suppliers.namePlaceholder")}
                  required
                  fullWidth
                  autoFocus
                  error={Boolean(errors.name)}
                  helperText={errors.name?.message}
                />
              )}
            />

            <Controller
              name="mobile"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={t("suppliers.mobileLabel")}
                  placeholder={t("suppliers.mobilePlaceholder")}
                  fullWidth
                  slotProps={{
                    htmlInput: {
                      inputMode: "tel",
                    },
                  }}
                  error={Boolean(errors.mobile)}
                  helperText={errors.mobile?.message}
                />
              )}
            />

            <Controller
              name="address"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={t("suppliers.addressLabel")}
                  placeholder={t("suppliers.addressPlaceholder")}
                  fullWidth
                  error={Boolean(errors.address)}
                  helperText={errors.address?.message}
                />
              )}
            />

            <Controller
              name="notes"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={t("suppliers.notesLabel")}
                  placeholder={t("suppliers.notesPlaceholder")}
                  fullWidth
                  multiline
                  minRows={2}
                  error={Boolean(errors.notes)}
                  helperText={errors.notes?.message}
                />
              )}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3, pt: 1.5, gap: 1.5 }}>
          <Button
            variant="outlined"
            color="inherit"
            onClick={onClose}
            fullWidth
            size="large"
          >
            {t("app.cancel")}
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            fullWidth
            size="large"
          >
            {t("app.save")}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
