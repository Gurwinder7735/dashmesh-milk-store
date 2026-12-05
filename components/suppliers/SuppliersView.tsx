"use client";

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { UserPlus, Users } from "lucide-react";
import type { Supplier } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectEntryCountBySupplierId, selectSuppliers } from "@/store/selectors";
import {
  addSupplier,
  deleteSupplier,
  updateSupplier,
} from "@/features/suppliers/supplierSlice";
import { useTranslation } from "@/i18n";
import type { SupplierFormValues } from "@/lib/validation";
import { SearchInput } from "@/components/common/SearchInput";
import { EmptyState } from "@/components/common/EmptyState";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { useToast } from "@/components/common/ToastProvider";
import { SupplierCard } from "./SupplierCard";
import { SupplierFormDialog } from "./SupplierForm";

export function SuppliersView() {
  const dispatch = useAppDispatch();
  const suppliers = useAppSelector(selectSuppliers);
  const entryCounts = useAppSelector(selectEntryCountBySupplierId);
  const { t } = useTranslation();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [deletingSupplier, setDeletingSupplier] = useState<Supplier | null>(null);

  const filteredSuppliers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return suppliers;
    return suppliers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.mobile && s.mobile.toLowerCase().includes(q)) ||
        (s.address && s.address.toLowerCase().includes(q)),
    );
  }, [searchQuery, suppliers]);

  const handleOpenAdd = () => {
    setEditingSupplier(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setFormOpen(true);
  };

  const handleFormSubmit = (values: SupplierFormValues) => {
    if (editingSupplier) {
      dispatch(
        updateSupplier({
          id: editingSupplier.id,
          ...values,
        }),
      );
      showToast(t("suppliers.updatedSuccess"), "success");
    } else {
      dispatch(addSupplier(values));
      showToast(t("suppliers.addedSuccess"), "success");
    }
    setFormOpen(false);
    setEditingSupplier(null);
  };

  const deletingCount = deletingSupplier
    ? (entryCounts[deletingSupplier.id] ?? 0)
    : 0;
  const deleteBlocked = deletingCount > 0;

  const handleConfirmDelete = () => {
    if (!deletingSupplier || deleteBlocked) return;
    dispatch(deleteSupplier(deletingSupplier.id));
    showToast(t("suppliers.deletedSuccess"), "success");
    setDeletingSupplier(null);
  };

  return (
    <Stack spacing={2.5}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
          flexWrap: "wrap",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          {t("suppliers.title")}
        </Typography>

        <Button
          variant="contained"
          size="large"
          startIcon={<UserPlus size={20} />}
          onClick={handleOpenAdd}
        >
          {t("dashboard.addSupplier")}
        </Button>
      </Box>

      {suppliers.length > 0 && (
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder={t("suppliers.searchPlaceholder")}
        />
      )}

      {filteredSuppliers.length === 0 ? (
        <EmptyState
          icon={<Users size={30} />}
          title={t("suppliers.noSuppliersTitle")}
          description={
            suppliers.length === 0
              ? t("suppliers.noSuppliersDesc")
              : t("suppliers.noSearchMatchDesc")
          }
          actionLabel={suppliers.length === 0 ? t("dashboard.addSupplier") : undefined}
          onAction={suppliers.length === 0 ? handleOpenAdd : undefined}
        />
      ) : (
        <Stack spacing={1.75}>
          {filteredSuppliers.map((supplier) => (
            <SupplierCard
              key={supplier.id}
              supplier={supplier}
              entryCount={entryCounts[supplier.id] ?? 0}
              onEdit={handleOpenEdit}
              onDelete={setDeletingSupplier}
            />
          ))}
        </Stack>
      )}

      <SupplierFormDialog
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingSupplier(null);
        }}
        onSubmit={handleFormSubmit}
        initialSupplier={editingSupplier}
      />

      <ConfirmDialog
        open={Boolean(deletingSupplier)}
        onClose={() => setDeletingSupplier(null)}
        blocked={deleteBlocked}
        title={
          deleteBlocked
            ? t("suppliers.deleteBlockedTitle")
            : t("suppliers.deleteConfirmTitle")
        }
        message={
          deletingSupplier
            ? deleteBlocked
              ? t("suppliers.deleteBlockedMessage", {
                  name: deletingSupplier.name,
                  count: deletingCount,
                })
              : t("suppliers.deleteConfirmMessage", {
                  name: deletingSupplier.name,
                })
            : ""
        }
        cancelLabel={deleteBlocked ? t("app.close") : t("app.cancel")}
        confirmLabel={deleteBlocked ? undefined : t("app.delete")}
        onConfirm={deleteBlocked ? undefined : handleConfirmDelete}
      />
    </Stack>
  );
}
