"use client";

import * as React from "react";

export type BreadcrumbItemType = {
  label: string;
  href?: string;
};

type BreadcrumbContextValue = {
  items: BreadcrumbItemType[];
  setItems: (items: BreadcrumbItemType[]) => void;
};

const BreadcrumbContext = React.createContext<BreadcrumbContextValue | null>(
  null,
);

export function BreadcrumbProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<BreadcrumbItemType[]>([]);
  const value = React.useMemo(() => ({ items, setItems }), [items]);

  return (
    <BreadcrumbContext.Provider value={value}>
      {children}
    </BreadcrumbContext.Provider>
  );
}

export function useBreadcrumb(): BreadcrumbContextValue {
  const ctx = React.useContext(BreadcrumbContext);
  return ctx ?? { items: [], setItems: () => {} };
}
