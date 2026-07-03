import type { ComponentType } from "react";

export interface FeatureSummaryItem {
  id?: string;
  label?: string;
  count?: number;
  icon?: ComponentType<any>;
}

