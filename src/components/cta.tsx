interface CTAProps {
  title?: string;
  subtitle?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  bgColor?: string;
  primaryButtonColor?: string;
  primaryButtonHoverColor?: string;
  textColor?: string;
}

export default function CTA({
  title = "Ready to dive in?",
  subtitle = "Start your free trial today.",
  primaryButtonText = "Get started",
  primaryButtonHref = "#",
  bgColor = "bg-white",
  primaryButtonColor = "bg-indigo-600",
  primaryButtonHoverColor = "hover:bg-indigo-500",
  textColor = "text-gray-900",
}: CTAProps) {
  return (
    <div className={bgColor}>
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:justify-between lg:px-8">
        <h2 className={`max-w-2xl text-4xl font-semibold tracking-tight ${textColor} sm:text-5xl`}>
          {title} <br />
          {subtitle}
        </h2>
        <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:shrink-0">
          <a
            href={primaryButtonHref}
            className={`rounded-md ${primaryButtonColor} px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm ${primaryButtonHoverColor} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600`}
          >
            {primaryButtonText}
          </a>
        </div>
      </div>
    </div>
  )
}
