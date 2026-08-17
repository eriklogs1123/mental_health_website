import { useEffect } from "react";
import { useBreadcrumb } from "@/components/provider/BreadcrumbProvider";

export function useBreadcrumbEffect(
  items: { label: string; href?: string }[],
  deps: React.DependencyList = [],
) {
  const { setItems } = useBreadcrumb();

  useEffect(() => {
    setItems(items);
  }, [setItems, ...deps]);
}
