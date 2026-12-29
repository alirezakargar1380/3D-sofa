'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { m } from 'framer-motion';
import {
  Box,
  Button,
  Chip,
  IconButton,
  Stack,
  Switch,
  Tooltip,
  Typography,
} from '@mui/material';

import Iconify from 'src/components/iconify';
import SectionHeading from 'src/components/section-heading';
import { MotionViewport, varFade } from 'src/components/animate';

// ----------------------------------------------------------------------
// Interactive preview of the upcoming 3D sofa editor: users can already
// rotate the Blender model and change body / armrest / pillow colors,
// while the copy makes clear the full feature is still in development.

const SofaEditorCanvas = dynamic(() => import('./sofa-editor-canvas'), { ssr: false });

const bodyColors = [
  { name: 'کرم', value: '#FFFFFF' },
  { name: 'سفالی', value: '#C46A4A' },
  { name: 'زیتونی', value: '#8A9A72' },
  { name: 'سرمه‌ای', value: '#46587E' },
  { name: 'خاکستری', value: '#A8ADB3' },
  { name: 'خردلی', value: '#D9A441' },
];

const armColors = [
  { name: 'کرم', value: '#FFFFFF' },
  { name: 'قهوه‌ای', value: '#7A5C43' },
  { name: 'سفالی', value: '#C46A4A' },
  { name: 'زیتونی', value: '#8A9A72' },
  { name: 'ذغالی', value: '#4A4A4F' },
];

const pillowColors = [
  { name: 'طرح‌دار', value: '#FFFFFF' },
  { name: 'سفالی', value: '#C46A4A' },
  { name: 'زیتونی', value: '#8A9A72' },
  { name: 'سرمه‌ای', value: '#46587E' },
];

type SwatchRowProps = {
  label: string;
  colors: { name: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
};

function SwatchRow({ label, colors, value, onChange }: SwatchRowProps) {
  const selected = colors.find((color) => color.value === value);
  return (
    <Box>
      <Typography variant="body2" sx={{ mb: 1 }}>
        {label}
        {selected && (
          <Box component="span" sx={{ color: 'grey.400' }}>
            {' '}
            — {selected.name}
          </Box>
        )}
      </Typography>
      <Stack direction="row" spacing={1}>
        {colors.map((color) => (
          <Tooltip key={color.value + color.name} title={color.name}>
            <Box
              component="button"
              type="button"
              aria-label={`${label}: ${color.name}`}
              onClick={() => onChange(color.value)}
              sx={{
                width: 34,
                height: 34,
                p: 0,
                cursor: 'pointer',
                borderRadius: '50%',
                bgcolor: color.value === '#FFFFFF' ? '#EFE6D8' : color.value,
                border: '2px solid',
                borderColor: value === color.value ? 'primary.light' : 'rgba(255,255,255,.25)',
                outline: value === color.value ? '2px solid rgba(217,139,99,.5)' : 'none',
                outlineOffset: 2,
                transition: 'transform .15s',
                '&:hover': { transform: 'scale(1.12)' },
              }}
            />
          </Tooltip>
        ))}
      </Stack>
    </Box>
  );
}

export default function HomeSofaEditor() {
  const [bodyColor, setBodyColor] = useState(bodyColors[0].value);
  const [armColor, setArmColor] = useState(armColors[0].value);
  const [pillowColor, setPillowColor] = useState(pillowColors[0].value);
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetKey, setResetKey] = useState(0);

  return (
    <MotionViewport>
      <m.div variants={varFade().inUp}>
        <SectionHeading
          title="ویرایشگر سه‌بعدی مبل"
          subtitle="مبلت را خودت طراحی کن؛ رنگ، پارچه و جزئیات، دقیقاً همان‌طور که دوست داری"
        />
      </m.div>

      <m.div variants={varFade().inUp}>
        <Box
          sx={{
            mt: 4,
            p: { xs: 2.5, md: 4 },
            borderRadius: 3,
            bgcolor: 'grey.900',
            color: 'common.white',
            display: 'grid',
            gap: { xs: 3, md: 5 },
            alignItems: 'center',
            gridTemplateColumns: { xs: '1fr', md: '1.25fr 1fr' },
          }}
        >
          {/* Interactive 3D preview */}
          <Box
            sx={{
              position: 'relative',
              borderRadius: 2,
              overflow: 'hidden',
              background:
                'radial-gradient(120% 120% at 50% 20%, #4A3A2C 0%, #2B2118 70%)',
            }}
          >
            <SofaEditorCanvas
              key={resetKey}
              bodyColor={bodyColor}
              armColor={armColor}
              pillowColor={pillowColor}
              autoRotate={autoRotate}
            />
            <Chip
              icon={<Iconify icon="solar:clock-circle-bold-duotone" width={17} />}
              label="پیش‌نمایش — در حال توسعه"
              sx={{
                position: 'absolute',
                top: 14,
                insetInlineStart: 14,
                bgcolor: 'primary.main',
                color: 'common.white',
                fontWeight: 700,
                '& .MuiChip-icon': { color: 'common.white' },
              }}
            />
            <Stack
              direction="row"
              alignItems="center"
              spacing={0.75}
              sx={{
                position: 'absolute',
                bottom: 12,
                insetInlineStart: 14,
                color: 'grey.300',
                pointerEvents: 'none',
              }}
            >
              <Iconify icon="solar:refresh-circle-bold-duotone" width={18} />
              <Typography variant="caption">بکش تا بچرخد، اسکرول کن تا نزدیک شود</Typography>
            </Stack>
            <Tooltip title="بازنشانی نما">
              <IconButton
                onClick={() => setResetKey((key) => key + 1)}
                sx={{
                  position: 'absolute',
                  bottom: 8,
                  insetInlineEnd: 10,
                  color: 'common.white',
                  bgcolor: 'rgba(255,255,255,.12)',
                  '&:hover': { bgcolor: 'rgba(255,255,255,.22)' },
                }}
              >
                <Iconify icon="solar:restart-bold-duotone" width={20} />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Copy + controls */}
          <Stack spacing={2.5} alignItems="flex-start">
            <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1.6 }}>
              همین حالا امتحانش کن،
              <br />
              نسخه کامل به‌زودی می‌آید
            </Typography>
            <Typography sx={{ color: 'grey.400', lineHeight: 2 }}>
              داریم روی ویرایشگر سه‌بعدی نستا کار می‌کنیم. فعلاً می‌توانی مدل را بچرخانی و رنگ بدنه
              و دسته‌های مبل را زنده عوض کنی؛ در نسخه کامل، انتخاب پارچه، ابعاد و مشاهده مبل در
              فضای خانه‌ات هم اضافه می‌شود.
            </Typography>

            <SwatchRow label="رنگ بدنه" colors={bodyColors} value={bodyColor} onChange={setBodyColor} />
            <SwatchRow label="رنگ دسته‌ها" colors={armColors} value={armColor} onChange={setArmColor} />
            <SwatchRow label="رنگ کوسن" colors={pillowColors} value={pillowColor} onChange={setPillowColor} />

            <Stack direction="row" alignItems="center" spacing={1}>
              <Switch
                checked={autoRotate}
                onChange={(event) => setAutoRotate(event.target.checked)}
                color="primary"
              />
              <Typography variant="body2">چرخش خودکار</Typography>
            </Stack>

            <Button
              variant="contained"
              color="primary"
              size="large"
              disabled
              sx={{ '&.Mui-disabled': { bgcolor: 'primary.dark', color: 'primary.lighter' } }}
            >
              نسخه کامل به‌زودی در دسترس
            </Button>
          </Stack>
        </Box>
      </m.div>
    </MotionViewport>
  );
}
