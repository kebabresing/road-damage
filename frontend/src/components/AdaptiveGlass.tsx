import {
  Children,
  cloneElement,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

import type { GlassActionButtonProps } from "@/components/liquid-glass/glass-action-button";
import type { GlassButtonProps } from "@/components/liquid-glass/glass-button";
import type { GlassTabOption, GlassTabsProps } from "@/components/liquid-glass/glass-tabs";
import { SUPPORTS_HARDWARE_GLASS } from "@/utils/glassCapability";

const OfficialGlassTabs = lazy(() =>
  import("@/components/liquid-glass/glass-tabs").then((m) => ({ default: m.GlassTabs }))
);
const OfficialGlassButton = lazy(() =>
  import("@/components/liquid-glass/glass-button").then((m) => ({ default: m.GlassButton }))
);
const OfficialGlassActionButton = lazy(() =>
  import("@/components/liquid-glass/glass-action-button").then((m) => ({
    default: m.GlassActionButton,
  }))
);

const tabSizes = {
  sm: "h-7 px-3 text-xs gap-1.5",
  md: "h-8 px-3.5 text-[13px] gap-1.5",
  lg: "h-10 px-4 text-sm gap-2",
};

function FallbackGlassTabs<T extends string>({
  options,
  value,
  onValueChange,
  orientation = "horizontal",
  size = "md",
  highlightClassName = "glass-lens-pill",
  className = "",
  ...aria
}: GlassTabsProps<T>) {
  const vertical = orientation === "vertical";
  const corners = /(^|\s)!?rounded-/.test(className)
    ? ""
    : vertical
      ? "rounded-[20px]"
      : "rounded-full";

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextKeys = vertical ? ["ArrowDown", "ArrowRight"] : ["ArrowRight", "ArrowDown"];
    const prevKeys = vertical ? ["ArrowUp", "ArrowLeft"] : ["ArrowLeft", "ArrowUp"];
    let nextIdx = -1;
    if (nextKeys.includes(e.key)) nextIdx = (index + 1) % options.length;
    else if (prevKeys.includes(e.key)) nextIdx = (index - 1 + options.length) % options.length;
    if (nextIdx >= 0) {
      e.preventDefault();
      onValueChange(options[nextIdx].value);
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label={aria["aria-label"]}
      aria-orientation={orientation}
      className={`relative inline-flex ${vertical ? "flex-col items-stretch" : "items-center"} gap-1 ${corners} bg-white/[0.05] p-1 ${className}`}
    >
      {options.map((o: GlassTabOption<T>, idx) => {
        const selected = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={o["aria-label"]}
            tabIndex={selected || (value === null && idx === 0) ? 0 : -1}
            onClick={() => onValueChange(o.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-150 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${tabSizes[size]} ${
              selected ? "text-white" : "text-neutral-400 hover:text-white"
            }`}
          >
            {selected && (
              <span
                aria-hidden="true"
                className={`absolute inset-0 rounded-full transition-opacity duration-150 ${highlightClassName}`}
              />
            )}
            {o.icon && <span className="relative z-10 flex">{o.icon}</span>}
            {o.label !== undefined && o.label !== null && o.label !== "" && (
              <span className="relative z-10">{o.label}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function AdaptiveGlassTabs<T extends string>(props: GlassTabsProps<T>) {
  const mergedProps: GlassTabsProps<T> = {
    highlightClassName: "glass-lens-pill",
    ...props,
  };
  if (!SUPPORTS_HARDWARE_GLASS) {
    return <FallbackGlassTabs {...mergedProps} />;
  }
  const TypedOfficialTabs = OfficialGlassTabs as unknown as (p: GlassTabsProps<T>) => ReactNode;
  return (
    <Suspense fallback={<FallbackGlassTabs {...mergedProps} />}>
      <TypedOfficialTabs {...mergedProps} />
    </Suspense>
  );
}

function FallbackGlassButton({
  children,
  icon,
  iconPosition = "end",
  material = "clear",
  size = "sm",
  asChild = false,
  className = "",
  onClick,
  disabled,
  title,
  "aria-label": ariaLabel,
}: GlassButtonProps) {
  const heightCls =
    size === "xl"
      ? "h-14 px-7 text-base"
      : size === "lg"
        ? "h-11 px-5 text-sm"
        : size === "md"
          ? "h-9 px-4 text-[13px]"
          : "h-8 px-3.5 text-xs";
  const materialCls = material === "clear" ? "glass-btn-clear" : "";
  const baseCls = `inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full font-semibold whitespace-nowrap transition-[transform,border-color,background-color,box-shadow] duration-150 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${heightCls} ${materialCls}`;

  if (asChild) {
    const child = Children.only(children) as ReactElement<{
      className?: string;
      children?: ReactNode;
    }>;
    return cloneElement(
      child,
      {
        title,
        "aria-label": ariaLabel,
        className: `${baseCls} ${child.props.className ?? ""} ${className}`,
      } as Record<string, unknown>,
      <>
        {icon && iconPosition === "start" && icon}
        <span>{child.props.children}</span>
        {icon && iconPosition === "end" && icon}
      </>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      onClick={(e) =>
        (onClick as ((ev: typeof e, details?: unknown) => unknown) | undefined)?.(e, {})
      }
      className={`${baseCls} ${className}`}
    >
      {icon && iconPosition === "start" && icon}
      <span>{children}</span>
      {icon && iconPosition === "end" && icon}
    </button>
  );
}

export function AdaptiveGlassButton(props: GlassButtonProps) {
  if (!SUPPORTS_HARDWARE_GLASS) {
    return <FallbackGlassButton {...props} />;
  }
  return (
    <Suspense fallback={<FallbackGlassButton {...props} />}>
      <OfficialGlassButton {...props} />
    </Suspense>
  );
}

function FallbackGlassActionButton({
  children,
  onAction,
  onActionError,
  pendingLabel,
  successLabel,
  errorLabel,
  resetAfter = 0,
  resetKey,
  sweep,
  material = "clear",
  disabled,
  size = "lg",
  className = "",
  title,
  "aria-label": ariaLabel,
}: GlassActionButtonProps) {
  const [phase, setPhase] = useState<"idle" | "pending" | "success" | "error">("idle");
  const activeRun = useRef(0);

  useEffect(() => {
    activeRun.current += 1;
    setPhase("idle");
  }, [resetKey]);

  const handleClick = async () => {
    if (disabled || phase === "pending") return;
    const runId = ++activeRun.current;
    setPhase("pending");
    try {
      await onAction();
      if (activeRun.current !== runId) return;
      if (sweep && typeof sweep === "object") {
        sweep.change?.();
      }
      setPhase("success");
      if (resetAfter > 0) {
        window.setTimeout(() => {
          if (activeRun.current === runId) setPhase("idle");
        }, resetAfter);
      }
    } catch (err) {
      if (activeRun.current !== runId) return;
      setPhase("error");
      onActionError?.(err);
    }
  };

  const heightCls = size === "sm" ? "h-9 text-[13px]" : size === "md" ? "h-10 text-sm" : "h-12 text-[15px]";
  const dropSizeCls = size === "sm" ? "size-9" : size === "md" ? "size-10" : "size-12";
  const label =
    phase === "pending"
      ? pendingLabel || children
      : phase === "success"
        ? successLabel || children
        : phase === "error"
          ? errorLabel || children
          : children;
  const isWhite = material === "tinted" && /\bbg-white\b/.test(className);
  const pillCls = isWhite ? "glass-btn-white" : material === "clear" ? "glass-btn-clear" : className;
  const apart = phase === "idle";

  return (
    <button
      type="button"
      disabled={disabled || phase === "pending"}
      title={title}
      aria-label={ariaLabel}
      onClick={() => void handleClick()}
      className={`group inline-flex cursor-pointer items-center font-semibold transition-[transform,opacity] duration-200 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] ${
        apart ? "gap-2.5" : "gap-0"
      } ${/\bw-full\b/.test(className) ? "w-full" : ""}`}
    >
      <span
        className={`inline-flex flex-1 items-center justify-center rounded-full px-6 transition-[border-radius,transform] duration-200 ${heightCls} ${pillCls}`}
      >
        <span className="truncate">{label}</span>
        {!apart && (
          <span aria-hidden="true" className="ml-2 inline-flex shrink-0 items-center">
            {phase === "pending" ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Check className="size-4" />
            )}
          </span>
        )}
      </span>
      {apart && (
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 ${dropSizeCls} ${pillCls}`}
        >
          <ArrowRight className="size-[18px]" />
        </span>
      )}
    </button>
  );
}

export function AdaptiveGlassActionButton(props: GlassActionButtonProps) {
  if (!SUPPORTS_HARDWARE_GLASS) {
    return <FallbackGlassActionButton {...props} />;
  }
  return (
    <Suspense fallback={<FallbackGlassActionButton {...props} />}>
      <OfficialGlassActionButton {...props} />
    </Suspense>
  );
}
