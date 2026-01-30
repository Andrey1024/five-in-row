import { AppBar, Container, Toolbar, Typography } from '@mui/material';
import styles from './app.module.scss';

export function App() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="span">
            Five In Row
          </Typography>
        </Toolbar>
      </AppBar>
      <Container className={styles['root']} maxWidth="md">
        {/* Main content */}
      </Container>
    </>
  );
}

export default App;
