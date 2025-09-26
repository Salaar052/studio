export function Footer() {
  return (
    <footer className="border-t bg-background/80">
      <div className="container mx-auto py-6 px-4 md:px-6">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} FurnishWeb. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
