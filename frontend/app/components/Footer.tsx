import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Spring Street</h3>
            <p className="text-muted-foreground max-w-md">
              Building an end-to-end global investing platform for resident Indians.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-muted-foreground hover:text-white transition-colors">Home</Link>
              <Link href="/products" className="text-muted-foreground hover:text-white transition-colors">Products</Link>
              <Link href="/faq" className="text-muted-foreground hover:text-white transition-colors">FAQ</Link>
              <Link href="/contact" className="text-muted-foreground hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Social</h4>
            <div className="flex flex-col gap-2">
              <Link href="#" className="text-muted-foreground hover:text-white transition-colors">Twitter</Link>
              <Link href="#" className="text-muted-foreground hover:text-white transition-colors">LinkedIn</Link>
              <Link href="#" className="text-muted-foreground hover:text-white transition-colors">Instagram</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>&copy; 2026 Spring Street. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
