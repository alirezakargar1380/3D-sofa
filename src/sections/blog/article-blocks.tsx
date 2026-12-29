'use client';

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Rating,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import type { ArticleBlock } from 'src/types/blog';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';

export default function ArticleBlocks({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <Stack spacing={3}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <Typography key={index} sx={{ fontSize: 17, lineHeight: 2.05, color: 'grey.800' }}>
                {block.text}
              </Typography>
            );
          case 'heading':
            return (
              <Typography key={index} id={block.id} variant="h4" sx={{ pt: 2, scrollMarginTop: 140 }}>
                {block.text}
              </Typography>
            );
          case 'quote':
            return (
              <Box
                key={index}
                sx={{
                  borderInlineStart: '4px solid',
                  borderColor: 'primary.main',
                  bgcolor: 'primary.lighter',
                  borderRadius: 2,
                  px: 3.5,
                  py: 3,
                }}
              >
                <Typography variant="h6" sx={{ lineHeight: 1.9 }}>
                  «{block.text}»
                </Typography>
                {block.author && (
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                    — {block.author}
                  </Typography>
                )}
              </Box>
            );
          case 'table':
            return (
              <Box key={index}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  {block.title}
                </Typography>
                <TableContainer sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, overflow: 'hidden' }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: 'grey.900' }}>
                        {block.columns.map((column) => (
                          <TableCell key={column} sx={{ color: 'common.white', fontWeight: 700 }}>
                            {column}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {block.rows.map((row, rowIndex) => (
                        <TableRow key={rowIndex} sx={{ bgcolor: rowIndex % 2 ? 'background.neutral' : 'background.paper' }}>
                          {row.cells.map((cell, cellIndex) => (
                            <TableCell key={cellIndex} sx={{ fontWeight: cellIndex === 0 ? 700 : 400 }}>
                              {cellIndex === 1 && row.rating ? (
                                <Rating value={row.rating} readOnly size="small" dir="ltr" />
                              ) : (
                                cell
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            );
          case 'checklist':
            return (
              <Box key={index}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  {block.title}
                </Typography>
                <Stack spacing={1.5}>
                  {block.items.map((item) => (
                    <Stack key={item} direction="row" spacing={1.25} alignItems="flex-start">
                      <Iconify icon="solar:check-circle-bold" width={22} sx={{ color: 'primary.main', mt: 0.25 }} />
                      <Typography sx={{ lineHeight: 1.9 }}>{item}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            );
          case 'image':
            return (
              <Box key={index}>
                <Image src={block.src} alt={block.caption} ratio="16/9" sx={{ borderRadius: 2 }} />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block', textAlign: 'center' }}>
                  {block.caption}
                </Typography>
              </Box>
            );
          case 'tip':
            return (
              <Stack
                key={index}
                direction="row"
                spacing={2}
                sx={{ bgcolor: 'secondary.lighter', borderRadius: 2, px: 3, py: 2.5 }}
              >
                <Iconify icon="solar:lightbulb-bolt-bold" width={30} sx={{ color: 'secondary.dark', mt: 0.5 }} />
                <Box>
                  <Typography variant="subtitle1" sx={{ color: 'secondary.darker' }}>
                    {block.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'secondary.darker', lineHeight: 1.95 }}>
                    {block.text}
                  </Typography>
                </Box>
              </Stack>
            );
          case 'faq':
            return (
              <Box key={index}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  {block.title}
                </Typography>
                <Stack spacing={1.5}>
                  {block.items.map((item) => (
                    <Accordion key={item.question} disableGutters>
                      <AccordionSummary expandIcon={<Iconify icon="solar:add-circle-linear" />}>
                        <Typography variant="subtitle2">{item.question}</Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.95 }}>
                          {item.answer}
                        </Typography>
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </Stack>
              </Box>
            );
          default:
            return null;
        }
      })}
    </Stack>
  );
}
