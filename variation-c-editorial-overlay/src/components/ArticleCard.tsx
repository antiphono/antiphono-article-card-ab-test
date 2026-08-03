import { Card, CardActionArea, Box, Chip, Stack, Typography } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTimeOutlined';
import ArticleIcon from '@mui/icons-material/ArticleOutlined';
import type { Article } from '../data/articles';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardActionArea
        component="a"
        href="#"
        sx={{
          position: 'relative',
          height: '100%',
          aspectRatio: '3 / 4',
          display: 'block',
          backgroundImage: `url(https://picsum.photos/seed/${article.imageSeed}/640/854)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Chip
          label={article.category}
          color={article.categoryColor}
          size="small"
          sx={{ position: 'absolute', top: 16, left: 16, fontWeight: 600 }}
        />

        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            p: 2.5,
            pt: 8,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0.85) 100%)',
          }}
        >
          <Typography
            variant="h6"
            component="h3"
            sx={{ color: '#fff', fontWeight: 700, lineHeight: 1.25, mb: 0.75 }}
          >
            {article.title}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255,255,255,0.82)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              mb: 1.25,
            }}
          >
            {article.description}
          </Typography>

          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', color: 'rgba(255,255,255,0.75)' }}>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
              <ArticleIcon fontSize="inherit" sx={{ fontSize: 15 }} />
              <Typography variant="caption">{article.format}</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
              <AccessTimeIcon fontSize="inherit" sx={{ fontSize: 15 }} />
              <Typography variant="caption">{article.readTimeMinutes} min read</Typography>
            </Stack>
          </Stack>
        </Box>
      </CardActionArea>
    </Card>
  );
}
