import { CssBaseline, ThemeProvider, Container, Box, Typography, Grid } from '@mui/material';
import { getAntiphonoTheme } from './theme/antiphonoTheme';
import { articles } from './data/articles';
import ArticleCard from './components/ArticleCard';

const theme = getAntiphonoTheme('light');

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100%', bgcolor: 'background.default', py: 6 }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 5 }}>
            <Typography variant="overline" color="text.secondary">
              Variation C — Editorial Overlay
            </Typography>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 600, mt: 0.5 }}>
              Latest articles
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {articles.map((article) => (
              <Grid key={article.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <ArticleCard article={article} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
