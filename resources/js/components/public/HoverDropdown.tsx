import { Link } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

type NavItem = { label: string; href: string };

export default function HoverDropdown({
    label,
    items,
    isActive,
}: {
    label: string;
    items: NavItem[];
    isActive: (href: string) => boolean;
}) {
    const [open, setOpen] = useState(false);
    const groupActive = items.some((item) => isActive(item.href));

    return (
        <div
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
            }}
            onKeyDown={(e) => {
                if (e.key === 'Escape') setOpen(false);
            }}
        >
            <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={open}
                className={`nav-link inline-flex items-center gap-1 outline-none text-xl ${
                    groupActive ? 'nav-link-active' : ''
                }`}
            >
                {label}
                <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                    }`}
                />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 z-50 pt-2"
                    >
                        <div className="min-w-56 rounded-lg border bg-background p-1.5 shadow-lg flex flex-col gap-1">
                            {items.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    viewTransition
                                    className={`block rounded-md px-3 py-2 text-lg transition-colors hover:bg-accent ${
                                        isActive(item.href)
                                            ? 'bg-accent font-semibold'
                                            : ''
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
