import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTimeOutlined';
import ArticleIcon from '@mui/icons-material/ArticleOutlined';
import type { Article } from '../data/articles';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Card variant="outlined">
      <CardActionArea
        component="a"
        href="#"
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: 'stretch',
        }}
      >
        <CardMedia
          component="img"
          image={`https://picsum.photos/seed/${article.imageSeed}/400/400`}
          alt=""
          sx={{
            width: { xs: '100%', sm: 176 },
            height: { xs: 160, sm: 'auto' },
            flexShrink: 0,
            aspectRatio: { xs: '16 / 9', sm: '1 / 1' },
            objectFit: 'cover',
          }}
        />

        <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0.75, minWidth: 0 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Chip label={article.category} color={article.categoryColor} size="small" variant="outlined" />
          </Stack>

          <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
            {article.title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {article.description}
          </Typography>

          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mt: 'auto', pt: 1, color: 'text.secondary' }}>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
              <ArticleIcon fontSize="inherit" sx={{ fontSize: 15 }} />
              <Typography variant="caption">{article.format}</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
              <AccessTimeIcon fontSize="inherit" sx={{ fontSize: 15 }} />
              <Typography variant="caption">{article.readTimeMinutes} min read</Typography>
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
