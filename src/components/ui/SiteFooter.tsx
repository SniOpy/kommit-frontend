import { footerContent } from '@/data/layout'

export default function SiteFooter() {
  return (
    <footer className="w-full px-6 py-10 text-center text-sm leading-5 text-muted-foreground">
      <p>
        {footerContent.copyright}
        <a
          href={footerContent.authorUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer font-bold"
        >
          {footerContent.authorName}
        </a>
      </p>
    </footer>
  )
}
