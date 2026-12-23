import React, { forwardRef, type ComponentPropsWithoutRef } from 'react';
import NextLink from 'next/link';

export type AppLinkProps = ComponentPropsWithoutRef<typeof NextLink>;

const AppLink = forwardRef<HTMLAnchorElement, AppLinkProps>(({ children, scroll, ...props }, ref) => {
  return (
    <NextLink {...props} ref={ref} scroll={scroll || false}>
      {children}
    </NextLink>
  );
});

AppLink.displayName = 'AppLink';
export default AppLink;
