import React from "react";
import MuiButton, { ButtonProps as MuiButtonProps } from "@mui/material/Button";

type Props = MuiButtonProps & {
  children: React.ReactNode;
};

export default function Button({ children, ...props }: Props) {
  return (
    <MuiButton
      {...props}
      variant="contained"
      disableElevation
      sx={{
        backgroundColor: "#ff822c",
        color: "#fff",
        fontWeight: 600,
        borderRadius: "0.5rem",
        textTransform: "none",
        transition: "all 0.3s ease",
        "&:hover": {
          backgroundColor: "#ea580c",
          boxShadow: "0 4px 10px rgba(234, 88, 12, 0.4)",
        },
      }}
      className={`rounded-lg font-semibold ${props.className || ""}`}
    >
      {children}
    </MuiButton>
  );
}
