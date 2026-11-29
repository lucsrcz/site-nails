"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type GlassEffectStyle = "clear" | "regular";

export interface GlassViewProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Matches expo-glass-effect's `glassEffectStyle` prop ("regular" | "clear"). */
  glassEffectStyle?: GlassEffectStyle;
  /** Optional tint color overlay (e.g. "#ce7385" or "#fc6998"). */
  tintColor?: string;
  /** Enables interactive hover/press optical sheen & spring response. */
  isInteractive?: boolean;
  /** Visual preset matching the site's neutral glass or tinted pink glass buttons. */
  variant?: "glass" | "pink";
  /** Element tag to render. */
  as?: "div" | "button" | "a";
  onClick?: React.MouseEventHandler<HTMLElement>;
  href?: string;
  target?: string;
  rel?: string;
  title?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
  "aria-expanded"?: boolean;
  "aria-pressed"?: boolean;
}

/**
 * Web-compatible GlassView inspired by `expo-glass-effect` (iOS Liquid Glass).
 * Provides multi-layered optical refraction, specular rim highlights, and
 * interactive pointer-reactive sheen for Next.js static exports.
 */
export function GlassView({
  children,
  className,
  style,
  glassEffectStyle = "regular",
  tintColor,
  isInteractive = true,
  variant = "glass",
  as = "button",
  ...rest
}: GlassViewProps) {
  const Tag = as as React.ElementType;

  const presetClass =
    variant === "pink"
      ? "expo-glass-pink"
      : glassEffectStyle === "clear"
        ? "expo-glass-clear"
        : "expo-glass-regular";

  const mergedStyle: React.CSSProperties = tintColor
    ? {
        ...style,
        backgroundColor: tintColor,
      }
    : { ...style };

  return (
    <Tag
      className={cn(
        "expo-glass-effect",
        presetClass,
        isInteractive && "expo-glass-interactive",
        className
      )}
      style={mergedStyle}
      {...rest}
    >
      <span className="expo-glass-specular" aria-hidden="true" />
      <span className="expo-glass-content">{children}</span>
    </Tag>
  );
}

export const ExpoGlassEffect = GlassView;
