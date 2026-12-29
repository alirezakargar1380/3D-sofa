import { Box, type SxProps, type Theme } from '@mui/material';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  color?: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
  variant?: 'filled' | 'soft';
  sx?: SxProps<Theme>;
};

export default function Label({ children, color = 'primary', variant = 'soft', sx }: Props) {
  return (
    <Box
      component="span"
      sx={[
        (theme) => ({
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.5,
          px: 1.25,
          py: 0.375,
          borderRadius: 999,
          fontSize: 12,
          fontWeight: 700,
          lineHeight: 1.6,
          ...(variant === 'filled'
            ? { bgcolor: theme.palette[color].main, color: theme.palette[color].contrastText }
            : { bgcolor: theme.palette[color].lighter, color: theme.palette[color].dark }),
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
}
