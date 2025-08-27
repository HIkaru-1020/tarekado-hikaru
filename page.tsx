"use client";

import { Container, Stack, Typography, Chip, Button, Breadcrumbs, Link, Card, CardContent, Snackbar } from "@mui/material";
import { useState } from "react";

// 日付フォーマット関数
function formatDateJP(iso: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
    weekday: "short",
    timeZone: "Asia/Tokyo",
  }).format(new Date(iso));
}

export default function EventDetailPage() {
  const [open, setOpen] = useState(false);

  // ダミーデータ
  const event = {
    id: 1,
    title: "Next.js勉強会",
    date: "2025-09-01T19:00:00+09:00",
    venue: "渋谷スクランブルスクエア",
    description: "最新のNext.jsについて学ぶイベントです。",
  };

  const handleReserve = () => {
    setOpen(true);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* パンくずリスト */}
      <Breadcrumbs sx={{ mb: 2 }}>
        <Link color="inherit" href="/events">
          イベント一覧
        </Link>
        <Typography color="text.primary">{event.title}</Typography>
      </Breadcrumbs>

      <Card sx={{ borderRadius: 4, boxShadow: 3 }}>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h4" component="h1" fontWeight="bold">
              {event.title}
            </Typography>
            <Stack direction="row" spacing={1}>
              <Chip label={formatDateJP(event.date)} color="primary" />
              <Chip label={event.venue} />
            </Stack>
            <Typography variant="body1">
              {event.description || "説明はまだありません。"}
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={2}>
              <Button variant="contained" color="primary" onClick={handleReserve}>
                予約する
              </Button>
              <Button variant="outlined" color="secondary">
                カレンダーに追加
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {/* Snackbar */}
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        message="第3回で実装"
      />
    </Container>
  );
}
