import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-8 px-6 lg:px-12 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="font-serif text-lg font-medium">
            CA<span className="text-muted-foreground">.</span>
          </Link>

          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
