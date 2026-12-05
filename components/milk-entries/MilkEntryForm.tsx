"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Alert from "@mui/material/Alert";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { CheckCircle2, Plus, UserPlus } from "lucide-react";
import type { MilkEntry, Supplier } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectSuppliers } from "@/store/selectors";
import { addSupplier } from "@/features/suppliers/supplierSlice";
import { addMilkEntry, updateMilkEntry } from "@/features/milkEntries/milkEntrySlice";
import { useTranslation } from "@/i18n";
import { getTodayDateString } from "@/lib/date";
import { fromTotalGrams, toTotalGrams } from "@/lib/quantity";
import {
  createMilkEntrySchema,
  type MilkEntryFormValues,
  type SupplierFormValues,
} from "@/lib/validation";
import { useToast } from "@/components/common/ToastProvider";
import { SupplierFormDialog } from "@/components/suppliers/SupplierForm";
import { DateSelector } from "./DateSelector";
import { SessionSelector } from "./SessionSelector";
import { MilkTypeSelector } from "./MilkTypeSelector";
import { QuantityInput } from "./QuantityInput";

interface MilkEntryFormProps {
  initialSupplierId?: string;
  editingEntry?: MilkEntry | null;
  onSaved?: () => void;
  onCancelEdit?: () => void;
}

export function MilkEntryForm({
  initialSupplierId = "",
  editingEntry = null,
  onSaved,
  onCancelEdit,
}: MilkEntryFormProps) {
  const dispatch = useAppDispatch();
  const suppliers = useAppSelector(selectSuppliers);
  const { t, language } = useTranslation();
  const { showToast } = useToast();

  const [justSaved, setJustSaved] = useState(false);
  const [supplierDialogOpen, setSupplierDialogOpen] = useState(false);
  const supplierInputRef = useRef<HTMLInputElement | null>(null);

  const schema = useMemo(() => createMilkEntrySchema(language), [language]);

  const initialBreakdown = useMemo(
    () => (editingEntry ? fromTotalGrams(editingEntry.quantityGrams) : null),
    [editingEntry],
  );

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<MilkEntryFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      supplierId: editingEntry?.supplierId ?? initialSupplierId,
      date: editingEntry?.date ?? getTodayDateString(),
      session: editingEntry?.session ?? "MORNING",
      milkType: editingEntry?.milkType ?? "BUFFALO",
      kg: initialBreakdown ? String(initialBreakdown.kg) : "",
      gm: initialBreakdown ? (initialBreakdown.gm > 0 ? String(initialBreakdown.gm) : "") : "",
      fat: editingEntry ? String(editingEntry.fat) : "",
    },
  });

  useEffect(() => {
    if (editingEntry) {
      const breakdown = fromTotalGrams(editingEntry.quantityGrams);
      reset({
        supplierId: editingEntry.supplierId,
        date: editingEntry.date,
        session: editingEntry.session,
        milkType: editingEntry.milkType,
        kg: breakdown.kg > 0 ? String(breakdown.kg) : "0",
        gm: breakdown.gm > 0 ? String(breakdown.gm) : "0",
        fat: String(editingEntry.fat),
      });
    } else if (initialSupplierId) {
      setValue("supplierId", initialSupplierId);
    }
  }, [editingEntry, initialSupplierId, reset, setValue]);

  const [kgVal = "", gmVal = "", currentDate, currentSession, currentMilkType] =
    useWatch({
      control,
      name: ["kg", "gm", "date", "session", "milkType"],
    });

  const handleFormSubmit = (values: MilkEntryFormValues) => {
    const kgNum = values.kg === "" ? 0 : Number(values.kg);
    const gmNum = values.gm === "" ? 0 : Number(values.gm);
    const totalGrams = toTotalGrams(kgNum, gmNum);
    const fatNum = Number(values.fat);

    if (editingEntry) {
      dispatch(
        updateMilkEntry({
          id: editingEntry.id,
          supplierId: values.supplierId,
          date: values.date,
          session: values.session,
          milkType: values.milkType,
          quantityGrams: totalGrams,
          fat: fatNum,
        }),
      );
      showToast(t("entries.updatedSuccess"), "success");
      onSaved?.();
      return;
    }

    dispatch(
      addMilkEntry({
        supplierId: values.supplierId,
        date: values.date,
        session: values.session,
        milkType: values.milkType,
        quantityGrams: totalGrams,
        fat: fatNum,
      }),
    );

    showToast(t("entries.savedSuccess"), "success");
    setJustSaved(true);

    // Clear the form cleanly while keeping date/session defaults ready for fast next entry
    reset({
      supplierId: "",
      date: values.date || getTodayDateString(),
      session: values.session,
      milkType: values.milkType,
      kg: "",
      gm: "",
      fat: "",
    });
    onSaved?.();
  };

  const handleAddAnother = () => {
    setJustSaved(false);
    reset({
      supplierId: "",
      date: currentDate || getTodayDateString(),
      session: currentSession,
      milkType: currentMilkType,
      kg: "",
      gm: "",
      fat: "",
    });
    supplierInputRef.current?.focus();
  };

  const handleQuickCreateSupplier = (values: SupplierFormValues) => {
    const action = dispatch(addSupplier(values));
    setValue("supplierId", action.payload.id, { shouldValidate: true });
    showToast(t("suppliers.addedSuccess"), "success");
    setSupplierDialogOpen(false);
  };

  return (
    <Stack spacing={2.5}>
      {justSaved && !editingEntry && (
        <Alert
          severity="success"
          icon={<CheckCircle2 size={22} />}
          sx={{
            borderRadius: "16px",
            p: 2,
            border: "1px solid #A7F3D0",
            bgcolor: "#ECFDF5",
            "& .MuiAlert-message": { width: "100%" },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1.5,
            }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#065F46" }}>
              {t("entries.savedSuccess")}
            </Typography>
            <Button
              variant="contained"
              size="medium"
              startIcon={<Plus size={18} />}
              onClick={handleAddAnother}
            >
              {t("entries.addAnother")}
            </Button>
          </Box>
        </Alert>
      )}

      <Card sx={{ p: { xs: 2.25, sm: 3 } }}>
        <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
          <Stack spacing={3}>
            {/* A. Supplier */}
            <Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 1,
                  gap: 1,
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {t("entries.supplierLabel")} *
                </Typography>
                <Button
                  size="small"
                  variant="text"
                  startIcon={<UserPlus size={16} />}
                  onClick={() => setSupplierDialogOpen(true)}
                  sx={{ minHeight: 36, px: 1.25 }}
                >
                  {t("dashboard.addSupplier")}
                </Button>
              </Box>

              {suppliers.length === 0 ? (
                <Alert
                  severity="info"
                  sx={{ borderRadius: "12px" }}
                  action={
                    <Button
                      color="inherit"
                      size="small"
                      variant="outlined"
                      onClick={() => setSupplierDialogOpen(true)}
                    >
                      {t("dashboard.addSupplier")}
                    </Button>
                  }
                >
                  {t("entries.noSuppliersAvailable")}
                </Alert>
              ) : (
                <Controller
                  name="supplierId"
                  control={control}
                  render={({ field }) => {
                    const selectedSupplier: Supplier | null =
                      suppliers.find((s) => s.id === field.value) ?? null;

                    return (
                      <Autocomplete
                        options={suppliers}
                        value={selectedSupplier}
                        getOptionLabel={(option) =>
                          option.address
                            ? `${option.name} (${option.address})`
                            : option.name
                        }
                        isOptionEqualToValue={(option, val) => option.id === val.id}
                        onChange={(_event, newValue) => {
                          setJustSaved(false);
                          field.onChange(newValue?.id ?? "");
                        }}
                        noOptionsText={t("app.noResults")}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            inputRef={supplierInputRef}
                            placeholder={t("entries.supplierPlaceholder")}
                            error={Boolean(errors.supplierId)}
                            helperText={errors.supplierId?.message}
                          />
                        )}
                      />
                    );
                  }}
                />
              )}
            </Box>

            {/* B. Date */}
            <Controller
              name="date"
              control={control}
              render={({ field }) => (
                <DateSelector
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.date?.message}
                />
              )}
            />

            {/* C. Session */}
            <Controller
              name="session"
              control={control}
              render={({ field }) => (
                <SessionSelector value={field.value} onChange={field.onChange} />
              )}
            />

            {/* D. Milk Type */}
            <Controller
              name="milkType"
              control={control}
              render={({ field }) => (
                <MilkTypeSelector value={field.value} onChange={field.onChange} />
              )}
            />

            {/* E. Quantity */}
            <QuantityInput
              kg={kgVal}
              gm={gmVal}
              onKgChange={(val) =>
                setValue("kg", val, { shouldValidate: Boolean(errors.kg) })
              }
              onGmChange={(val) =>
                setValue("gm", val, { shouldValidate: Boolean(errors.gm || errors.kg) })
              }
              kgError={errors.kg?.message}
              gmError={errors.gm?.message}
            />

            {/* F. Fat Percentage */}
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                {t("entries.fatLabel")} *
              </Typography>
              <Controller
                name="fat"
                control={control}
                render={({ field }) => (
                  <TextField
                    value={field.value}
                    onChange={(e) => {
                      const raw = e.target.value;
                      if (/^\d{0,2}(\.\d{0,2})?$/.test(raw)) {
                        field.onChange(raw);
                      }
                    }}
                    placeholder={t("entries.fatPlaceholder")}
                    fullWidth
                    error={Boolean(errors.fat)}
                    helperText={errors.fat?.message}
                    slotProps={{
                      htmlInput: {
                        inputMode: "decimal",
                        style: { fontSize: "1.3rem", fontWeight: 700 },
                      },
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 700 }}>
                              %
                            </Typography>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                )}
              />
            </Box>

            {/* G. Submit */}
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ pt: 0.5 }}>
              {editingEntry && onCancelEdit && (
                <Button
                  variant="outlined"
                  color="inherit"
                  size="large"
                  fullWidth
                  onClick={onCancelEdit}
                >
                  {t("app.cancel")}
                </Button>
              )}
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={isSubmitting || suppliers.length === 0}
                sx={{ minHeight: 56, fontSize: "1.12rem" }}
              >
                {editingEntry ? t("entries.updateEntry") : t("entries.saveEntry")}
              </Button>
            </Stack>
          </Stack>
        </form>
      </Card>

      <SupplierFormDialog
        open={supplierDialogOpen}
        onClose={() => setSupplierDialogOpen(false)}
        onSubmit={handleQuickCreateSupplier}
      />
    </Stack>
  );
}
