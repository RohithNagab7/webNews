interface NestedColorTypes {
  readonly primary: string;
  readonly secondary: string;
  readonly tertiary?: string;
  readonly colorGradient?: string;
};

interface DimensionsTypes {
  readonly primaryBorderRadius: string;
};

interface BreakPointsTypes {
  readonly mobileDimension: string;
  readonly tabDimension: string;
  readonly laptopDimension: string;
};

export interface ThemeTypes {
  readonly name: string;
  readonly primaryBG: string;
  readonly lightPrimaryBG: string;
  readonly navBarBG: string;
  readonly text: NestedColorTypes;
  readonly button: NestedColorTypes;
  readonly border: NestedColorTypes;
  readonly dimensions: DimensionsTypes;
  readonly breakPoints: BreakPointsTypes;
};
