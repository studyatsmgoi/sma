type AboutHeadingComponentProps = {
  label?: string
  title: string
  description?: string
}

function AboutHeadingComponent({
  label,
  title,
  description,
}: AboutHeadingComponentProps) {
  return (
    <div className="max-w-3xl space-y-3">
      {label ? (
        <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          {label}
        </p>
      ) : null}
      <div className="space-y-2">
        <h2 className="font-heading text-2xl leading-tight font-semibold text-balance sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export default AboutHeadingComponent
