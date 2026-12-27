import type { ReactNode } from 'react'
import { Link } from 'react-router'
import Logo from '@/components/ui/Logo'

type NavbarProps = {
  children: ReactNode
}

export default function Navbar({ children }: NavbarProps) {
  return (
    <header className="flex w-full items-center justify-between gap-2 bg-white/80 px-3 py-5 sm:gap-4 sm:px-6 backdrop-blur-[6px]">
      <Link to="/" className="cursor-pointer">
        <Logo />
      </Link>
      <nav className="flex items-center gap-2 sm:gap-6">{children}</nav>
    </header>
  )
}
