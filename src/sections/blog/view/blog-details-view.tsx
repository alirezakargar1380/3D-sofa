'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  Chip,
  Container,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';

import { paths } from 'src/routes/paths';
import { blogPosts } from 'src/data/blog';
import { products } from 'src/data/products';
import type { BlogPost } from 'src/types/blog';
import { fCompact, fNumber } from 'src/utils/format-number';

import Image from 'src/components/image';
import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import ProductCard from 'src/components/product-card';
import SectionHeading from 'src/components/section-heading';

import BlogSidebar from '../blog-sidebar';
import BlogComments from '../blog-comments';
import ArticleBlocks from '../article-blocks';
import RelatedArticlesSlider from '../related-articles-slider';

const shareIcons = [
  { icon: 'mdi:telegram', label: 'اشتراک در تلگرام' },
  { icon: 'mdi:whatsapp', label: 'اشتراک در واتساپ' },
  { icon: 'solar:link-linear', label: 'کپی لینک' },
];

export default function BlogDetailsView({ post }: { post: BlogPost }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const index = blogPosts.findIndex((item) => item.id === post.id);
  const prevPost = blogPosts[index - 1];
  const nextPost = blogPosts[index + 1];
  const related = blogPosts.filter((item) => item.id !== post.id);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Container maxWidth="xl" sx={{ pt: { xs: 4, md: 6 } }}>
      <Breadcrumbs
        separator={<Iconify icon="solar:alt-arrow-left-linear" width={15} />}
        sx={{ mb: 4, '& .MuiBreadcrumbs-li': { fontSize: 13 } }}
      >
        <Typography component={Link} href={paths.home} color="text.secondary" sx={{ textDecoration: 'none' }}>
          خانه
        </Typography>
        <Typography component={Link} href={paths.blog.root} color="text.secondary" sx={{ textDecoration: 'none' }}>
          وبلاگ
        </Typography>
        <Typography color="primary.main" sx={{ fontWeight: 700 }}>
          {post.category}
        </Typography>
      </Breadcrumbs>

      {/* Article header */}
      <Stack alignItems="center" spacing={2.5} sx={{ textAlign: 'center', maxWidth: 820, mx: 'auto' }}>
        <Label color="primary" variant="filled">
          {post.category}
        </Label>
        <Typography variant="h1" sx={{ fontSize: { xs: 28, sm: 36, md: 44 }, lineHeight: 1.5 }}>
          {post.title}
        </Typography>
        <Typography color="text.secondary" sx={{ fontSize: 16, lineHeight: 2 }}>
          {post.subtitle}
        </Typography>

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          spacing={{ xs: 2, md: 3.5 }}
          flexWrap="wrap"
          useFlexGap
          sx={{ pt: 1 }}
        >
          <Stack direction="row" alignItems="center" spacing={1.25}>
            <Avatar src={post.author.avatar} alt={post.author.name} sx={{ width: 42, height: 42 }} />
            <Box sx={{ textAlign: 'start' }}>
              <Typography variant="subtitle2">{post.author.name}</Typography>
              <Typography variant="caption" color="text.secondary">
                {post.author.role}
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={0.75} sx={{ color: 'text.secondary' }}>
            <Iconify icon="solar:calendar-linear" width={19} />
            <Typography variant="body2">{post.date}</Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={0.75} sx={{ color: 'text.secondary' }}>
            <Iconify icon="solar:clock-circle-linear" width={19} />
            <Typography variant="body2">{fNumber(post.readTime)} دقیقه مطالعه</Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={0.75} sx={{ color: 'text.secondary' }}>
            <Iconify icon="solar:eye-linear" width={19} />
            <Typography variant="body2">{fCompact(post.views)} بازدید</Typography>
          </Stack>
          <Stack direction="row" spacing={0.5}>
            {shareIcons.map((item) => (
              <IconButton
                key={item.icon}
                size="small"
                aria-label={item.label}
                onClick={item.icon === 'solar:link-linear' ? handleCopy : undefined}
                sx={{ border: '1px solid', borderColor: 'divider', color: 'text.secondary' }}
              >
                <Iconify icon={copied && item.icon === 'solar:link-linear' ? 'solar:check-circle-bold' : item.icon} width={18} />
              </IconButton>
            ))}
          </Stack>
        </Stack>
      </Stack>

      {/* Hero image */}
      <Box sx={{ mt: 5 }}>
        <Image src={post.cover} alt={post.title} ratio="21/9" priority sx={{ borderRadius: 2.5 }} />
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1.5, display: 'block', textAlign: 'center' }}>
          {post.coverCaption}
        </Typography>
      </Box>

      {/* Body + sidebar (RTL: article right, sidebar left) */}
      <Box
        sx={{
          mt: 6,
          display: 'grid',
          gap: { xs: 5, lg: 6 },
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 340px' },
          alignItems: 'start',
        }}
      >
        <Box>
          <ArticleBlocks blocks={post.content} />

          {/* Tags + actions */}
          <Divider sx={{ my: 4 }} />
          <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" useFlexGap spacing={2}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap alignItems="center">
              <Typography variant="subtitle2">برچسب‌ها:</Typography>
              {post.tags.map((tag) => (
                <Chip key={tag} label={`#${tag}`} variant="outlined" clickable />
              ))}
            </Stack>
            <Stack direction="row" spacing={1}>
              <Button
                variant={liked ? 'contained' : 'outlined'}
                color="error"
                startIcon={<Iconify icon={liked ? 'solar:heart-bold' : 'solar:heart-linear'} width={19} />}
                onClick={() => setLiked((prev) => !prev)}
              >
                {fNumber(124 + (liked ? 1 : 0))}
              </Button>
              <Button
                variant={saved ? 'contained' : 'outlined'}
                color="primary"
                startIcon={<Iconify icon={saved ? 'solar:bookmark-bold' : 'solar:bookmark-linear'} width={19} />}
                onClick={() => setSaved((prev) => !prev)}
              >
                {saved ? 'ذخیره شد' : 'ذخیره'}
              </Button>
            </Stack>
          </Stack>

          {/* Prev / next */}
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, mt: 4 }}>
            {prevPost ? (
              <Card component={Link} href={paths.blog.details(prevPost.slug)} sx={{ p: 2.5, textDecoration: 'none' }}>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ color: 'primary.main', mb: 0.75 }}>
                  <Iconify icon="solar:arrow-right-linear" width={18} />
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    مقاله قبلی
                  </Typography>
                </Stack>
                <Typography variant="subtitle2" color="text.primary">
                  {prevPost.title}
                </Typography>
              </Card>
            ) : (
              <Box />
            )}
            {nextPost && (
              <Card component={Link} href={paths.blog.details(nextPost.slug)} sx={{ p: 2.5, textDecoration: 'none' }}>
                <Stack direction="row" alignItems="center" justifyContent="flex-end" spacing={1} sx={{ color: 'primary.main', mb: 0.75 }}>
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    مقاله بعدی
                  </Typography>
                  <Iconify icon="solar:arrow-left-linear" width={18} />
                </Stack>
                <Typography variant="subtitle2" color="text.primary" sx={{ textAlign: 'end' }}>
                  {nextPost.title}
                </Typography>
              </Card>
            )}
          </Box>
        </Box>

        <BlogSidebar post={post} />
      </Box>

      {/* Related products */}
      <Box sx={{ mt: { xs: 8, md: 11 } }}>
        <SectionHeading title="محصولات مرتبط با این مقاله" viewAllHref={paths.shop} />
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Box>
      </Box>

      {/* Author bio */}
      <Card sx={{ mt: 8, p: { xs: 3, md: 4 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems={{ sm: 'center' }}>
          <Avatar src={post.author.avatar} alt={post.author.name} sx={{ width: 96, height: 96 }} />
          <Box>
            <Typography variant="caption" color="primary.main" sx={{ fontWeight: 800 }}>
              درباره نویسنده
            </Typography>
            <Typography variant="h6" sx={{ mt: 0.5 }}>
              {post.author.name} · {post.author.role}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 2 }}>
              {post.author.bio}
            </Typography>
          </Box>
        </Stack>
      </Card>

      {/* Related articles (Swiper) */}
      <Box sx={{ mt: { xs: 8, md: 11 } }}>
        <SectionHeading title="مقاله‌های مرتبط" viewAllHref={paths.blog.root} />
        <RelatedArticlesSlider posts={related} />
      </Box>

      {/* Comments */}
      <Box sx={{ mt: { xs: 6, md: 9 }, maxWidth: 860 }}>
        <BlogComments />
      </Box>

      {/* Mobile sticky action bar */}
      <Box
        sx={{
          display: { xs: 'flex', md: 'none' },
          position: 'fixed',
          bottom: 76,
          insetInline: 16,
          zIndex: 1050,
          alignItems: 'center',
          gap: 1,
          p: 1,
          borderRadius: 999,
          bgcolor: 'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(10px)',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 16px 32px -14px rgba(43,33,24,.35)',
        }}
      >
        <IconButton aria-label="پسندیدن" onClick={() => setLiked((prev) => !prev)} sx={{ color: liked ? 'error.main' : 'text.secondary' }}>
          <Iconify icon={liked ? 'solar:heart-bold' : 'solar:heart-linear'} />
        </IconButton>
        <Typography variant="caption" sx={{ fontWeight: 700 }}>
          {fNumber(124 + (liked ? 1 : 0))}
        </Typography>
        <IconButton aria-label="دیدگاه‌ها" sx={{ color: 'text.secondary' }}>
          <Iconify icon="solar:chat-round-linear" />
        </IconButton>
        <IconButton aria-label="اشتراک‌گذاری" onClick={handleCopy} sx={{ color: 'text.secondary' }}>
          <Iconify icon="solar:share-linear" />
        </IconButton>
        <Button component={Link} href={paths.shop} variant="contained" color="primary" sx={{ flexGrow: 1 }}>
          مشاهده محصولات مرتبط
        </Button>
      </Box>
    </Container>
  );
}
