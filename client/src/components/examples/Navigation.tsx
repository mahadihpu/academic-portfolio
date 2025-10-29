import Navigation from '../Navigation';
import { ThemeProvider } from '../ThemeProvider';

export default function NavigationExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-16 p-8">
          <p className="text-muted-foreground">Scroll down to see the navigation bar change...</p>
        </div>
      </div>
    </ThemeProvider>
  );
}
