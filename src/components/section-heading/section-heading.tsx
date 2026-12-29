import Link from 'next/link';
import { Box, Stack, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

type Props = {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  align?: 'start' | 'center';
};

export default function SectionHeading({ title, subtitle, viewAllHref, align = 'start' }: Props) {
  return (
    <Stack
      direction="row"
      alignItems="flex-end"
      justifyContent={align === 'center' ? 'center' : 'space-between'}
      sx={{ mb: { xs: 3, md: 4 }, textAlign: align === 'center' ? 'center' : 'start' }}
    >
      <Box>
        <Typography variant="h3" sx={{ fontSize: { xs: 24, md: 30 } }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {viewAllHref && align === 'start' && (
        <Stack
          component={Link}
          href={viewAllHref}
          direction="row"
          alignItems="center"
          spacing={0.5}
          sx={{ color: 'primary.main', fontWeight: 700, fontSize: 14, textDecoration: 'none', whiteSpace: 'nowrap' }}
        >
          مشاهده همه
          <Iconify icon="solar:arrow-left-linear" width={18} />
        </Stack>
      )}
    </Stack>
  );
}
