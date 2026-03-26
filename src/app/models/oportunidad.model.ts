export type EtapaVenta = 'PROSPECTO' | 'REUNION' | 'PROPUESTA' | 'NEGOCIACION' | 'GANADA' | 'PERDIDA';

export interface Oportunidad {
    id: number;
    titulo: string;
    montoEsperado: number;
    etapa: EtapaVenta;
    fechaCierreEstimada: string;
    clienteId: number;
    nombreEmpresa: string;
}

export interface OportunidadRegistro {
    titulo: string;
    montoEsperado: number;
    etapa: EtapaVenta;
    fechaCierreEstimada: string;
    clienteId: number;
}