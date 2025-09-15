export type RequestItem = {
    ID: number;
    Title: string;                 // "Título"
    Objetivo?: string;
    TipoRequerimiento?: string;    // Choice: "Detalle" | ...
    FechaCorte?: string;           // Date
    FechaInicio?: string;          // Date
    FechaFin?: string;             // Date
    DetalleCriterios?: string;
    Estado?: string;               // Choice: "Activo"/...
    FechaCierre?: string;          // Date
    UsuarioAsignadoId?: number;    // Persona (si lo usas)
  };
  
  export type FieldCatalogItem = {
    ID: number;
    Title: string; // o Nombre — ajusta si el visible es "Nombre"
    Nombre?: string;
    TipoDato?: string;
    Descripcion?: string;
  };
  
  export type NewRequestPayload = {
    Title: string;
    Objetivo?: string;
    TipoRequerimiento?: string;
    FechaCorte?: Date | null;
    FechaInicio?: Date | null;
    FechaFin?: Date | null;
    DetalleCriterios?: string;
    Estado?: string;
  };
  
  export type LinkRow = {
    IdRequerimiento: number;
    IdCampo: number;
  };
  