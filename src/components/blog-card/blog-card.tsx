'use client';

import Link from 'next/link';
import { m } from 'framer-motion';
import { Avatar, Box, Card, Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';
import type { BlogPost } from 'src/types/blog';
import { fNumber } from 'src/utils/format-number';

import Image from 'src/components/image';
import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import { varFade } from 'src/components/animate';

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <m.div variants={varFade().inUp} style={{ height: '100%' }}>
      <Card
        sx={{
          height: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          transition: 'transform .4s ease, box-shadow .4s ease',
          '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 22px 40px -18px rgba(43,33,24,.25)' },
          '&:hover img': { transform: 'scale(1.05)' },
          '& img': { transition: 'transform .7s cubic-bezier(.22,1,.36,1)' },
        }}
      >
        <Box component={Link} href={paths.blog.details(post.slug)} sx={{ position: 'relative', display: 'block' }}>
          <Image src={post.cover} alt={post.title} ratio="16/10" />
          <Label color="primary" variant="filled" sx={{ position: 'absolute', top: 14, insetInlineStart: 14 }}>
            {post.category}
          </Label>
        </Box>

        <Stack spacing={1.25} sx={{ p: 2.5, flexGrow: 1 }}>
          <Typography
            component={Link}
            href={paths.blog.details(post.slug)}
            variant="h6"
            sx={{ color: 'text.primary', textDecoration: 'none', lineHeight: 1.6, '&:hover': { color: 'primary.main' } }}
          >
            {post.title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
          >
            {post.excerpt}
          </Typography>

          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 'auto', pt: 1.5 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Avatar src={post.author.avatar} alt={post.author.name} sx={{ width: 30, height: 30 }} />
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', lineHeight: 1.3 }}>
                  {post.author.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {post.date} · {fNumber(post.readTime)} دقیقه مطالعه
                </Typography>
              </Box>
            </Stack>
            <Stack
              component={Link}
              href={paths.blog.details(post.slug)}
              direction="row"
              alignItems="center"
              spacing={0.25}
              sx={{ color: 'primary.main', fontWeight: 700, fontSize: 13, textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              ادامه مطلب
              <Iconify icon="solar:arrow-left-linear" width={16} />
            </Stack>
          </Stack>
        </Stack>
      </Card>
    </m.div>
  );
}
