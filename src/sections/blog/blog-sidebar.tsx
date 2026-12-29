'use client';

import Link from 'next/link';
import { Avatar, Box, Button, Card, Stack, TextField, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';
import { blogPosts } from 'src/data/blog';
import type { BlogPost } from 'src/types/blog';
import { fCompact } from 'src/utils/format-number';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';

type Props = { post: BlogPost };

export default function BlogSidebar({ post }: Props) {
  const headings = post.content.filter((block) => block.type === 'heading');
  const popular = [...blogPosts].sort((a, b) => b.views - a.views).slice(0, 3);

  return (
    <Stack spacing={3} sx={{ position: { lg: 'sticky' }, top: 140 }}>
      {/* Table of contents */}
      <Card sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 2 }}>
          فهرست مطالب
        </Typography>
        <Stack spacing={0.5}>
          {headings.map((heading, index) =>
            heading.type === 'heading' ? (
              <Stack
                key={heading.id}
                component="a"
                href={`#${heading.id}`}
                direction="row"
                spacing={1.25}
                alignItems="center"
                sx={{
                  px: 1.5,
                  py: 1,
                  borderRadius: 2,
                  color: index === 0 ? 'primary.dark' : 'text.secondary',
                  bgcolor: index === 0 ? 'primary.lighter' : 'transparent',
                  textDecoration: 'none',
                  fontSize: 14,
                  fontWeight: index === 0 ? 700 : 500,
                  '&:hover': { bgcolor: 'primary.lighter', color: 'primary.dark' },
                }}
              >
                <Typography variant="caption" sx={{ fontWeight: 800 }}>
                  {(index + 1).toLocaleString('fa-IR')}
                </Typography>
                {heading.text}
              </Stack>
            ) : null
          )}
        </Stack>
      </Card>

      {/* Author */}
      <Card sx={{ p: 3, textAlign: 'center' }}>
        <Avatar src={post.author.avatar} alt={post.author.name} sx={{ width: 76, height: 76, mx: 'auto' }} />
        <Typography variant="subtitle1" sx={{ mt: 1.5 }}>
          {post.author.name}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {post.author.role}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
          {post.author.bio}
        </Typography>
        <Button variant="outlined" color="primary" fullWidth sx={{ mt: 2 }}>
          دنبال کردن
        </Button>
      </Card>

      {/* Newsletter */}
      <Box sx={{ borderRadius: 2.5, bgcolor: 'grey.900', color: 'common.white', p: 3 }}>
        <Stack spacing={2}>
          <Typography variant="subtitle1">عضو خبرنامه شوید</Typography>
          <Typography variant="body2" sx={{ color: 'grey.400' }}>
            از جدیدترین مقاله‌ها و پیشنهادهای ویژه نستا زودتر از همه باخبر شوید.
          </Typography>
          <TextField
            size="small"
            placeholder="ایمیل شما"
            sx={{
              '& .MuiOutlinedInput-root': { bgcolor: 'grey.800', color: 'common.white', borderRadius: 999 },
              '& input::placeholder': { color: 'grey.500', opacity: 1 },
            }}
          />
          <Button variant="contained" color="primary" fullWidth>
            عضویت
          </Button>
        </Stack>
      </Box>

      {/* Most viewed */}
      <Card sx={{ p: 3 }}>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
          <Iconify icon="solar:fire-bold" sx={{ color: 'primary.main' }} />
          <Typography variant="subtitle1">پربازدیدترین‌ها</Typography>
        </Stack>
        <Stack spacing={2.5}>
          {popular.map((item) => (
            <Stack
              key={item.id}
              component={Link}
              href={paths.blog.details(item.slug)}
              direction="row"
              spacing={1.5}
              sx={{ textDecoration: 'none', color: 'text.primary' }}
            >
              <Image src={item.cover} alt={item.title} ratio="1/1" sx={{ width: 72, flexShrink: 0, borderRadius: 2.5 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ lineHeight: 1.6 }}>
                  {item.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {item.date} · {fCompact(item.views)} بازدید
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      </Card>
    </Stack>
  );
}
