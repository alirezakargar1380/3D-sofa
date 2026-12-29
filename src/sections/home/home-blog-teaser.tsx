'use client';

import { Box } from '@mui/material';

import { paths } from 'src/routes/paths';
import { blogPosts } from 'src/data/blog';

import BlogCard from 'src/components/blog-card';
import SectionHeading from 'src/components/section-heading';
import { MotionViewport } from 'src/components/animate';

// ----------------------------------------------------------------------

export default function HomeBlogTeaser() {
  return (
    <Box>
      <SectionHeading title="از وبلاگ" subtitle="راهنمای خرید و ایده‌های دکوراسیون" viewAllHref={paths.blog.root} />
      {/* <MotionViewport> */}
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
          }}
        >
          {blogPosts.slice(0, 3).map((post, index) => (
            <BlogCard key={index} post={post} />
          ))}
        </Box>
      {/* </MotionViewport> */}
    </Box>
  );
}
