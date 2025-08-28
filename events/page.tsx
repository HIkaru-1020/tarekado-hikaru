"use client";

import {
  Container,
  Stack,
  Typography,
  Chip,
  Button,
  Breadcrumbs,
  Link,
  Card,
  CardContent,
  Snackbar,
} from "@mui/material";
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

// UTC変換してGoogleカレンダー用のフォーマットにする関数
function formatDateForGoogle(iso: string, durationHours = 2) {
  const start = new Date(iso);
  const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);

  const toStr = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  return { start: toStr(start), end: toStr(end) };
}

export default function EventDetailPage() {
  const [open, setOpen] = useState(false);

  // ダミーデータ
  const event = {
    id: 1,
    title: "Next.js勉強会",
    date: "2025-09-01T19:00:00+09:00",
    venue: "北九州市ミクニワールドスタジアム",
    description: "最新のNext.jsについて学ぶイベントです。",
  };

  const handleReserve = () => {
    setOpen(true);
  };

  // Googleカレンダーリンク生成
  const { start, end } = formatDateForGoogle(event.date);
  const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    event.title
  )}&dates=${start}/${end}&details=${encodeURIComponent(
    event.description
  )}&location=${encodeURIComponent(event.venue)}&sf=true&output=xml`;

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
              <Button
                variant="contained"
                color="primary"
                onClick={handleReserve}
              >
                予約する
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                component="a"
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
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
