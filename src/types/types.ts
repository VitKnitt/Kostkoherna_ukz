export type CookieSettingsType = {
  necessary: boolean;
  functional: boolean;
  performance: boolean;
  analytic: boolean;
  commercial: boolean;
  others: boolean;
};

export type ParamType = {
  id: string;
};

export type SortType = {
  id: number;
};

export interface SwitchElementsType {
  children: React.ReactNode;
}
