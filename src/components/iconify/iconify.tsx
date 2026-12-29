import { Icon } from '@iconify/react';
import { Box, type SxProps, type Theme } from '@mui/material';

type Props = {
  icon: string;
  width?: number;
  sx?: SxProps<Theme>;
};

export default function Iconify({ icon, width = 22, sx }: Props) {
  return (
    <Box component="span" sx={{ display: 'inline-flex', flexShrink: 0, ...sx }}>
      <Icon icon={icon} width={width} height={width} />
    </Box>
  );
}
