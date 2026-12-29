'use client';

import { useState, type FormEvent } from 'react';
import { Avatar, Box, Button, Card, IconButton, Stack, TextField, Typography } from '@mui/material';

import { blogComments } from 'src/data/blog';
import type { BlogComment } from 'src/types/blog';
import { fNumber } from 'src/utils/format-number';

import Iconify from 'src/components/iconify';

export default function BlogComments() {
  const [comments, setComments] = useState<BlogComment[]>(blogComments);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [text, setText] = useState('');
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !text.trim()) return;
    setComments((prev) => [
      {
        id: `c-${Date.now()}`,
        name: name.trim(),
        avatar: '/assets/images/placeholder.webp',
        date: 'همین حالا',
        text: text.trim(),
        likes: 0,
      },
      ...prev,
    ]);
    setName('');
    setEmail('');
    setText('');
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>
        دیدگاه‌ها ({fNumber(comments.length)})
      </Typography>

      <Stack spacing={2.5}>
        {comments.map((comment) => (
          <Card key={comment.id} sx={{ p: 3 }}>
            <Stack direction="row" spacing={2}>
              <Avatar src={comment.avatar} alt={comment.name} sx={{ width: 48, height: 48 }} />
              <Box sx={{ flexGrow: 1 }}>
                <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap" useFlexGap>
                  <Typography variant="subtitle2">{comment.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {comment.date}
                  </Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.95 }}>
                  {comment.text}
                </Typography>
                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 1 }}>
                  <IconButton
                    size="small"
                    aria-label="پسندیدن"
                    onClick={() => setLiked((prev) => ({ ...prev, [comment.id]: !prev[comment.id] }))}
                    sx={{ color: liked[comment.id] ? 'error.main' : 'text.secondary' }}
                  >
                    <Iconify icon={liked[comment.id] ? 'solar:heart-bold' : 'solar:heart-linear'} width={19} />
                  </IconButton>
                  <Typography variant="caption" color="text.secondary">
                    {fNumber(comment.likes + (liked[comment.id] ? 1 : 0))}
                  </Typography>
                  <Button size="small" color="inherit" sx={{ minHeight: 32 }}>
                    پاسخ
                  </Button>
                </Stack>
              </Box>
            </Stack>
          </Card>
        ))}
      </Stack>

      <Card component="form" onSubmit={handleSubmit} sx={{ p: 3, mt: 4 }}>
        <Typography variant="subtitle1" sx={{ mb: 2 }}>
          دیدگاه خود را بنویسید
        </Typography>
        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField fullWidth label="نام شما" value={name} onChange={(e) => setName(e.target.value)} required />
            <TextField
              fullWidth
              label="ایمیل شما"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Stack>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="متن دیدگاه..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            sx={{ alignSelf: 'flex-start' }}
            endIcon={<Iconify icon="solar:plain-2-linear" width={19} />}
          >
            ارسال دیدگاه
          </Button>
        </Stack>
      </Card>
    </Box>
  );
}
