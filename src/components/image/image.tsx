import NextImage from 'next/image';
import { Box, type SxProps, type Theme } from '@mui/material';

type Props = {
  src: string;
  alt: string;
  ratio?: string;
  sx?: SxProps<Theme>;
  priority?: boolean;
};

export default function Image({ src, alt, ratio = '16/10', sx, priority }: Props) {
  return (
    <Box sx={{ position: 'relative', width: 1, aspectRatio: ratio, overflow: 'hidden', ...sx }}>
      <NextImage
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 900px) 100vw, 50vw"
        style={{ objectFit: 'cover' }}
      />
    </Box>
  );
}
