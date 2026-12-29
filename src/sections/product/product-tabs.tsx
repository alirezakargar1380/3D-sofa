'use client';

import { useState } from 'react';
import {
  Avatar, Box, Card, Rating, Stack, Tab, Table, TableBody, TableCell,
  TableContainer, TableRow, Tabs, Typography,
} from '@mui/material';

import type { Product } from 'src/types/product';
import { fNumber } from 'src/utils/format-number';

// ----------------------------------------------------------------------

export default function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState(0);

  return (
    <Card sx={{ p: { xs: 2.5, md: 4 } }}>
      <Tabs
        value={tab}
        onChange={(_, value: number) => setTab(value)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ borderBottom: '1px solid', borderColor: 'divider', mb: 3 }}
      >
        <Tab label="توضیحات" />
        <Tab label="مشخصات فنی" />
        <Tab label={`دیدگاه‌ها (${fNumber(product.reviews)})`} />
      </Tabs>

      {tab === 0 && (
        <Stack spacing={2}>
          <Typography color="text.secondary" sx={{ lineHeight: 2.1 }}>
            {product.description}
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 2.1 }}>
            همه مبل‌های نستا به‌صورت سفارشی و با پارچه انتخابی شما ساخته می‌شوند. اسکلت از چوب راش
            گرجستان، نشیمن از فوم سرد با تراکم بالا و کوسن‌ها از ترکیب پر و الیاف سیلیکونی است تا
            فرم خود را سال‌ها حفظ کنند. برای انتخاب پارچه مناسب، مقاله «چطور پارچه مناسب مبل را
            انتخاب کنیم؟» در وبلاگ نستا را بخوانید.
          </Typography>
        </Stack>
      )}

      {tab === 1 && (
        <TableContainer>
          <Table>
            <TableBody>
              {product.specs.map((spec) => (
                <TableRow key={spec.label} sx={{ '&:nth-of-type(odd)': { bgcolor: 'background.neutral' } }}>
                  <TableCell sx={{ fontWeight: 700, width: { xs: 140, md: 220 }, border: 'none' }}>
                    {spec.label}
                  </TableCell>
                  <TableCell sx={{ border: 'none', color: 'text.secondary' }}>{spec.value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {tab === 2 && (
        <Stack spacing={3}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography variant="h3">{fNumber(product.rating)}</Typography>
            <Box>
              <Rating value={product.rating} precision={0.1} readOnly dir="ltr" />
              <Typography variant="body2" color="text.secondary">
                بر اساس {fNumber(product.reviews)} دیدگاه مشتریان
              </Typography>
            </Box>
          </Stack>
          {product.reviewsList.map((review) => (
            <Stack key={review.id} direction="row" spacing={2}>
              <Avatar src={review.avatar} alt={review.name} sx={{ width: 52, height: 52 }} />
              <Box sx={{ flexGrow: 1 }}>
                <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap" useFlexGap>
                  <Typography variant="subtitle2">{review.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {review.date}
                  </Typography>
                </Stack>
                <Rating value={review.rating} precision={0.5} readOnly size="small" dir="ltr" sx={{ my: 0.5 }} />
                <Typography color="text.secondary" sx={{ lineHeight: 2 }}>
                  {review.text}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      )}
    </Card>
  );
}
