"use client";

import Box from "@mui/material/Box";
import { Check } from "lucide-react";

interface PinInputProps {
  length: number;
  valueLength: number;
  status: "idle" | "error" | "success";
  ariaLabel: string;
}

export function PinInput({
  length,
  valueLength,
  status,
  ariaLabel,
}: PinInputProps) {
  return (
    <Box
      role="status"
      aria-label={ariaLabel}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
        my: 2,
      }}
    >
      {Array.from({ length }).map((_, idx) => {
        const filled = idx < valueLength;
        const isSuccess = status === "success";
        const isError = status === "error";

        let borderColor = filled ? "#0D6E4E" : "#CBD5E1";
        let bgColor = filled ? "#ECFDF5" : "#FFFFFF";
        let dotColor = "#0D6E4E";

        if (isSuccess) {
          borderColor = "#10B981";
          bgColor = "#D1FAE5";
          dotColor = "#065F46";
        } else if (isError) {
          borderColor = "#DC2626";
          bgColor = "#FEE2E2";
          dotColor = "#DC2626";
        }

        return (
          <Box
            key={idx}
            sx={{
              width: 56,
              height: 56,
              borderRadius: "16px",
              border: "2px solid",
              borderColor,
              bgcolor: bgColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 180ms ease",
              transform: filled ? "scale(1.03)" : "scale(1)",
            }}
          >
            {isSuccess ? (
              <Check size={24} color={dotColor} strokeWidth={2.8} />
            ) : filled ? (
              <Box
                sx={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  bgcolor: dotColor,
                }}
              />
            ) : null}
          </Box>
        );
      })}
    </Box>
  );
}
