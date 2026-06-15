//* SHARED UI COMPONENT TYPES

import type { ReactNode } from "react";

export interface ITabList {
  label: string;
  value: string;
}

export interface ITabContent {
  value: string;
  content: ReactNode;
}

export interface ICustomTabGroup {
  defaultTab?: string;
  tabList: ITabList[];
  tabContent: ITabContent[];
}

export interface ICustomTooltip {
  action: string;
  content?: string;
}

export interface IAddButton {
  label: string;
  setOpen: (open: boolean) => void;
}
