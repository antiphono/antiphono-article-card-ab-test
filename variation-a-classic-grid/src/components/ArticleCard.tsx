import {
  Box,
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
    <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea
        component="a"
        href="#"
        sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            image={`https://picsum.photos/seed/${article.imageSeed}/640/360`}
            alt=""
            sx={{ aspectRatio: '16 / 9', objectFit: 'cover' }}
          />
          <Chip
            label={article.category}
            color={article.categoryColor}
            size="small"
            sx={{ position: 'absolute', top: 12, left: 12, fontWeight: 600 }}
          />
        </Box>

        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
            {article.title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              flexGrow: 1,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {article.description}
          </Typography>

          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', pt: 1, color: 'text.secondary' }}>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
              <ArticleIcon fontSize="inherit" sx={{ fontSize: 16 }} />
              <Typography variant="caption">{article.format}</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
              <AccessTimeIcon fontSize="inherit" sx={{ fontSize: 16 }} />
              <Typography variant="caption">{article.readTimeMinutes} min read</Typography>
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
