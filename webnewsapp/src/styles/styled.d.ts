import "styled-components";
import { ThemeTypes } from "./GlobalThemeUtils";

declare module "styled-components" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends ThemeTypes {}
}