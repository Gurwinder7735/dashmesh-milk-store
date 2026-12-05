"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { Delete, RotateCcw } from "lucide-react";

interface NumericKeypadProps {
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  disabled?: boolean;
  backspaceLabel: string;
  clearLabel: string;
}

const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function NumericKeypad({
  onDigit,
  onBackspace,
  onClear,
  disabled = false,
  backspaceLabel,
  clearLabel,
}: NumericKeypadProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 1.5,
        width: "100%",
        maxWidth: 320,
        mx: "auto",
      }}
    >
      {DIGITS.map((digit) => (
        <Button
          key={digit}
          variant="outlined"
          disabled={disabled}
          onClick={() => onDigit(digit)}
          sx={{
            minHeight: 64,
            fontSize: "1.6rem",
            fontWeight: 700,
            borderRadius: "16px",
            borderColor: "#E2E8F0",
            bgcolor: "#FFFFFF",
            color: "#1A202C",
            boxShadow: "0 2px 6px rgba(15, 23, 42, 0.04)",
            "&:hover": {
              bgcolor: "#ECFDF5",
              borderColor: "#0D6E4E",
            },
            "&:active": {
              transform: "scale(0.97)",
            },
          }}
        >
          {digit}
        </Button>
      ))}

      <Button
        variant="outlined"
        disabled={disabled}
        onClick={onClear}
        aria-label={clearLabel}
        sx={{
          minHeight: 64,
          borderRadius: "16px",
          borderColor: "#E2E8F0",
          bgcolor: "#F8FAFC",
          color: "#475569",
          "&:hover": {
            bgcolor: "#F1F5F9",
            borderColor: "#CBD5E1",
          },
        }}
      >
        <RotateCcw size={22} />
      </Button>

      <Button
        variant="outlined"
        disabled={disabled}
        onClick={() => onDigit("0")}
        sx={{
          minHeight: 64,
          fontSize: "1.6rem",
          fontWeight: 700,
          borderRadius: "16px",
          borderColor: "#E2E8F0",
          bgcolor: "#FFFFFF",
          color: "#1A202C",
          boxShadow: "0 2px 6px rgba(15, 23, 42, 0.04)",
          "&:hover": {
            bgcolor: "#ECFDF5",
            borderColor: "#0D6E4E",
          },
          "&:active": {
            transform: "scale(0.97)",
          },
        }}
      >
        0
      </Button>

      <Button
        variant="outlined"
        disabled={disabled}
        onClick={onBackspace}
        aria-label={backspaceLabel}
        sx={{
          minHeight: 64,
          borderRadius: "16px",
          borderColor: "#E2E8F0",
          bgcolor: "#FEF2F2",
          color: "#B91C1C",
          "&:hover": {
            bgcolor: "#FEE2E2",
            borderColor: "#FCA5A5",
          },
        }}
      >
        <Delete size={24} />
      </Button>
    </Box>
  );
}
