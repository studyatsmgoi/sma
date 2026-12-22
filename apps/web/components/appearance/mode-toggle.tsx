"use client";

import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip";
import { DarkInner } from "@workspace/ui/components/ui/dark-inner";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ModeToggle() {
  const { resolvedTheme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || !resolvedTheme || !systemTheme) {
    return <span aria-hidden="true" className="size-10" />;
  }

  const isDark = resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";

  return (
    <Tooltip>
      <TooltipTrigger render={<DarkInner
        toggled={isDark}
        onClick={() => setTheme(nextTheme === systemTheme ? "system" : nextTheme)}
      />} />
      <TooltipContent>
        <p>Switch to {nextTheme} mode</p>
      </TooltipContent>
    </Tooltip>
  );
}