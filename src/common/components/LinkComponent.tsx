"use client";
import { Launch } from "@mui/icons-material";
import { Link as MuiLink, LinkProps as MuiLinkProps } from "@mui/material";
import NextLink, { LinkProps as NextLinkProps } from "next/link";
import { useIntentPrefetch } from "common/hooks/ui/useIntentPrefetch";

//Combines the props of Next Link and Mui Link, adds the custom props
export type LinkComponentProps = Omit<MuiLinkProps, "component" | "href"> &
  Omit<NextLinkProps, "passHref"> & {
    showExternalIcon?: boolean;
    openInNewTab?: boolean;
    /** Prefetch on hover/focus/touch instead of on entering the viewport */
    prefetchOnIntent?: boolean;
  };

/**
 * Mui Link styled component, Next Link behavior
 * @param props ```MuiLinkProps & { showExternalIcon?: boolean }```
 * @returns
 */
export const LinkComponent = ({
  showExternalIcon,
  openInNewTab = false,
  prefetchOnIntent = false,
  children,
  ...rest
}: LinkComponentProps) => {
  const intentPrefetch = useIntentPrefetch();

  return (
    <MuiLink
      component={NextLink}
      rel={openInNewTab ? "noopener noreferrer" : undefined}
      target={openInNewTab ? "_blank" : undefined}
      {...(prefetchOnIntent ? intentPrefetch : {})}
      {...rest}
    >
      {children}
      {showExternalIcon && (
        <Launch sx={{ display: "inline-flex", verticalAlign: "middle", ml: 0.5 }} color="inherit" fontSize="inherit" />
      )}
    </MuiLink>
  );
};
