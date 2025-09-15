import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface IRequerimientosbiProps {
  context: WebPartContext;       // ← NUEVO (usaremos esto)
  description?: string;
  isDarkTheme?: boolean;
  environmentMessage?: string;
  hasTeamsContext?: boolean;
  userDisplayName?: string;
}
