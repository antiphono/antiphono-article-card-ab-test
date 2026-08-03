import { CssBaseline, ThemeProvider, Container, Box, Typography, Stack } from '@mui/material';
import { getAntiphonoTheme } from './theme/antiphonoTheme';
import { articles } from './data/articles';
import ArticleCard from './components/ArticleCard';

const theme = getAntiphonoTheme('light');

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100%', bgcolor: 'background.default', py: 6 }}>
        <Container maxWidth="md">
          <Box sx={{ mb: 5 }}>
            <Typography variant="overline" color="text.secondary">
              Variation B — Horizontal List
            </Typography>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 600, mt: 0.5 }}>
              Latest articles
            </Typography>
          </Box>

          <Stack spacing={2}>
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
