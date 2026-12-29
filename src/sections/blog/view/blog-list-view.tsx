'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  Container,
  InputAdornment,
  Pagination,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import { paths } from 'src/routes/paths';
import { blogCategories, blogPosts } from 'src/data/blog';
import { fNumber } from 'src/utils/format-number';

import Image from 'src/components/image';
import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import BlogCard from 'src/components/blog-card';
import { MotionViewport } from 'src/components/animate';

const PAGE_SIZE = 6;

export default function BlogListView() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('همه');
  const [page, setPage] = useState(1);

  const featured = blogPosts.find((post) => post.featured) ?? blogPosts[0];

  const filtered = useMemo(
    () =>
      blogPosts.filter((post) => {
        const matchCategory = category === 'همه' || post.category === category;
        const matchQuery =
          !query.trim() ||
          post.title.includes(query.trim()) ||
          post.excerpt.includes(query.trim()) ||
          post.tags.some((tag) => tag.includes(query.trim()));
        return matchCategory && matchQuery;
      }),
    [query, category]
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const showFeatured = category === 'همه' && !query.trim() && page === 1;

  const handleCategory = (value: string) => {
    setCategory(value);
    setPage(1);
  };

  return (
    <Container maxWidth="xl" sx={{ pt: { xs: 5, md: 8 } }}>
      {/* Hero */}
      <Stack alignItems="center" spacing={2} sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto' }}>
        <Label color="primary">مجله نستا</Label>
        <Typography variant="h1" sx={{ fontSize: { xs: 34, md: 48 } }}>
          وبلاگ نستا
        </Typography>
        <Typography color="text.secondary" sx={{ fontSize: 17 }}>
          راهنمای خرید، ایده‌های دکوراسیون و نکته‌های نگهداری مبل
        </Typography>
        <TextField
          fullWidth
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
          placeholder="جستجو در مقاله‌ها..."
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="solar:magnifer-linear" />
                </InputAdornment>
              ),
              sx: { borderRadius: 999, px: 1 },
            },
          }}
          sx={{ mt: 1 }}
        />
      </Stack>

      {/* Category filters */}
      <Stack
        direction="row"
        spacing={1}
        flexWrap="wrap"
        useFlexGap
        justifyContent="center"
        sx={{ mt: 4 }}
      >
        {blogCategories.map((item) => (
          <Chip
            key={item}
            label={item}
            clickable
            color={category === item ? 'primary' : 'default'}
            variant={category === item ? 'filled' : 'outlined'}
            onClick={() => handleCategory(item)}
            sx={{ px: 1, height: 38, fontSize: 14 }}
          />
        ))}
      </Stack>

      {/* Featured article */}
      {showFeatured && (
        <Card sx={{ mt: 5, overflow: 'hidden' }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.15fr 1fr' },
              alignItems: 'stretch',
            }}
          >
            <Box component={Link} href={paths.blog.details(featured.slug)} sx={{ display: 'block', minHeight: { md: 380 } }}>
              <Image src={featured.cover} alt={featured.title} ratio="16/10" sx={{ height: 1 }} priority />
            </Box>
            <Stack spacing={2} justifyContent="center" sx={{ p: { xs: 3, md: 5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Label color="primary" variant="filled">
                  {featured.category}
                </Label>
                <Label color="secondary">مقاله ویژه</Label>
              </Stack>
              <Typography
                component={Link}
                href={paths.blog.details(featured.slug)}
                variant="h3"
                sx={{ color: 'text.primary', textDecoration: 'none', lineHeight: 1.5, '&:hover': { color: 'primary.main' } }}
              >
                {featured.title}
              </Typography>
              <Typography color="text.secondary">{featured.excerpt}</Typography>
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Avatar src={featured.author.avatar} alt={featured.author.name} sx={{ width: 40, height: 40 }} />
                <Box>
                  <Typography variant="subtitle2">{featured.author.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {featured.date} · {fNumber(featured.readTime)} دقیقه مطالعه
                  </Typography>
                </Box>
              </Stack>
              <Button
                component={Link}
                href={paths.blog.details(featured.slug)}
                variant="contained"
                color="primary"
                size="large"
                sx={{ alignSelf: 'flex-start' }}
                endIcon={<Iconify icon="solar:arrow-left-linear" width={19} />}
              >
                خواندن مقاله
              </Button>
            </Stack>
          </Box>
        </Card>
      )}

      {/* Grid */}
      {visible.length > 0 ? (
        // <MotionViewport>
          <Box
            sx={{
              mt: 5,
              display: 'grid',
              gap: 3,
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
            }}
          >
            {visible.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </Box>
        // </MotionViewport>
      ) : (
        <Stack alignItems="center" spacing={2} sx={{ py: 10, textAlign: 'center' }}>
          <Iconify icon="solar:notebook-linear" width={56} sx={{ color: 'text.disabled' }} />
          <Typography variant="h6">مقاله‌ای پیدا نشد</Typography>
          <Typography color="text.secondary">عبارت دیگری را جستجو کنید یا دسته‌بندی را تغییر دهید.</Typography>
          <Button
            variant="outlined"
            color="primary"
            onClick={() => {
              setQuery('');
              handleCategory('همه');
            }}
          >
            نمایش همه مقاله‌ها
          </Button>
        </Stack>
      )}

      {pageCount > 1 && (
        <Stack alignItems="center" sx={{ mt: 6 }}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, value) => setPage(value)}
            color="primary"
            shape="rounded"
          />
        </Stack>
      )}

      {/* Newsletter */}
      <Box
        sx={{
          mt: 10,
          borderRadius: 2.5,
          bgcolor: 'grey.900',
          color: 'common.white',
          px: { xs: 3, md: 8 },
          py: { xs: 5, md: 7 },
          textAlign: 'center',
        }}
      >
        <Stack spacing={2} alignItems="center" sx={{ maxWidth: 560, mx: 'auto' }}>
          <Typography variant="h4">عضو خبرنامه شوید</Typography>
          <Typography variant="body2" sx={{ color: 'grey.400' }}>
            از جدیدترین مقاله‌ها و پیشنهادهای ویژه زودتر از همه باخبر شوید.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ width: 1 }}>
            <TextField
              fullWidth
              placeholder="ایمیل شما"
              sx={{
                '& .MuiOutlinedInput-root': { bgcolor: 'grey.800', color: 'common.white', borderRadius: 999 },
                '& input::placeholder': { color: 'grey.500', opacity: 1 },
              }}
            />
            <Button variant="contained" color="primary" size="large" sx={{ whiteSpace: 'nowrap' }}>
              عضویت
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Container>
  );
}
