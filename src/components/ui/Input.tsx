import React from "react";
import TextField, { TextFieldProps } from "@mui/material/TextField";

type Props = TextFieldProps & {
  label?: string;
};

export default function Input({ label, ...props }: Props) {
  return (
    <TextField
      {...props}
      label={label}
      variant="outlined"
      fullWidth
      size="small"
      InputProps={{
        className: "bg-white rounded-lg",
      }}
    />
  );
}
