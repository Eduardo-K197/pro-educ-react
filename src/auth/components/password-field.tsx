import type { TextFieldProps } from '@mui/material/TextField';

import { useState } from 'react';

import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = Omit<TextFieldProps, 'type' | 'onChange' | 'value'> & {
  value: string;
  onChange: (value: string) => void;
};

/** Campo de senha com botão de mostrar/ocultar. */
export function PasswordField({ value, onChange, ...other }: Props) {
  const [show, setShow] = useState(false);
  return (
    <TextField
      fullWidth
      type={show ? 'text' : 'password'}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={() => setShow((v) => !v)} edge="end" aria-label="Mostrar senha">
              <Iconify icon={show ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
            </IconButton>
          </InputAdornment>
        ),
      }}
      {...other}
    />
  );
}
