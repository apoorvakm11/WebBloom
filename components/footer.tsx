"use client"

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 px-4 md:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">WebBloom</h3>
            <p className="text-sm text-muted-foreground">Premium freelance services for digital excellence.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Work</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#portfolio" className="hover:text-primary transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Services
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
         
        </div>
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 WebBloom. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
