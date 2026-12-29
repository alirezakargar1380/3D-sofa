'use client';

import { Container, Stack } from '@mui/material';

import HomeHero from '../home-hero';
import HomeCategories from '../home-categories';
import HomeBestSellers from '../home-best-sellers';
import HomeSofaEditor from '../home-sofa-editor';
import HomeWhyNesta from '../home-why-nesta';
import HomeTestimonials from '../home-testimonials';
import HomeBlogTeaser from '../home-blog-teaser';
import HomeNewsletter from '../home-newsletter';

// ----------------------------------------------------------------------

export default function HomeView() {
  return (
    <Container maxWidth="xl" sx={{ pt: { xs: 5, md: 8 }, pb: { xs: 4, md: 6 } }}>
      <Stack spacing={{ xs: 8, md: 12 }}>
        <HomeHero />
        <HomeCategories />
        <HomeBestSellers />
        <HomeSofaEditor />
        <HomeWhyNesta />
        <HomeTestimonials />
        <HomeBlogTeaser />
        <HomeNewsletter />
      </Stack>
    </Container>
  );
}
