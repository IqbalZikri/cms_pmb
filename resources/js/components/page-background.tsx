const BG_SIZES = [480, 768, 1280, 1920, 2560, 3840];

const BG_SRCSET = BG_SIZES.map((w) => `/bg/bg-${w}.webp ${w}w`).join(
    ', ',
);

export default function PageBackground({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative isolate bg-[#f5f5f3] font-sans text-neutral-900">
            <img
                src="/images/bg/bg-1920.webp"
                srcSet={BG_SRCSET}
                sizes="100vw"
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                className="absolute inset-0 -z-10 h-full w-full object-contain"
            />
            {children}
        </div>
    );
}
