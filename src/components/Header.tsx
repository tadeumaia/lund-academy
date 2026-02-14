'use client'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

type NavigationItem = {
  name: string
  href: string
}

type HeaderProps = {
  navigation: NavigationItem[]
  ctaButton?: {
    text: string
    href: string
    className?: string
  }
  backgroundColor?: string
  textColor?: string
  mobileMenuBgColor?: string
  logoColor?: string
}
import { Dialog } from '@headlessui/react'
import LundLogo from './LundIcon'
import { Button } from './ui/button'
import Link from 'next/link'

export function Header({
  navigation,
  ctaButton,
  backgroundColor = 'bg-black',
  textColor = 'text-white',
  mobileMenuBgColor = 'bg-black',
  logoColor = 'fill-flamingo-500'
}: HeaderProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    return (
        <header className="fixed top-0 left-0 right-0 z-[100] bg-black/80 backdrop-blur-md border-b border-white/5">
            <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
                <div className="flex lg:flex-1">
                    <a href="/" className="-m-1.5 p-1.5">
                        <span className="sr-only">Lund Academy</span>
                        <LundLogo className="h-8 w-auto fill-flamingo-500" />
                    </a>
                </div>
                <div className="flex lg:hidden">
                    <button
                        type="button"
                        className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <span className="sr-only">Abrir menu principal</span>
                        <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                    </button>
                </div>
                <div className="hidden md:flex md:gap-x-12 md:justify-center md:flex-1">
                    {navigation.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="text-sm font-medium text-white/70 transition-colors hover:text-white"
                        >
                            {item.name}
                        </a>
                    ))}
                </div>
                {ctaButton && (
                    <div className="hidden lg:flex lg:flex-1 lg:justify-end">
                        <Button
                            asChild
                            className={ctaButton.className || "bg-white text-black hover:bg-white/90 transition-colors"}
                        >
                            <Link href={ctaButton.href}>
                                {ctaButton.text}
                            </Link>
                        </Button>
                    </div>
                )}
            </nav>
            <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
                <div className="fixed inset-0 z-50" />
                <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-black/95 backdrop-blur-lg px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-white/10">
                    <div className="flex items-center justify-between">
                        <a href="#" className="-m-1.5 p-1.5">
                            <span className="sr-only">Lund Academy</span>
                            <LundLogo className="h-8 w-auto fill-flamingo-500" />
                        </a>
                        <button
                            type="button"
                            className="-m-2.5 rounded-md p-2.5 text-white"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <span className="sr-only">Fechar menu</span>
                            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                        </button>
                    </div>
                    <div className="mt-6 flow-root">
                        <div className="-my-6 divide-y divide-white/5">
                            <div className="space-y-2 py-6">
                                {navigation.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className="block rounded-lg px-3 py-2 text-base font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {item.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </Dialog.Panel>
            </Dialog>
        </header>
    )
}
