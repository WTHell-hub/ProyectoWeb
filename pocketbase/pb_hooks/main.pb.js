// @ts-nocheck
/// <reference path="..\pb_data\types.d.ts" />

onRecordUpdate((e) => {
  const record = e.record;

  // Obtenemos el estado antes del cambio (sintaxis moderna de PocketBase)
  const original = record.original();
  const nuevoEstado = record.getString("estado");
  const estadoAnterior = original.getString("estado");

  // Si el estado no cambia (ej. solo editas el diagnóstico), lo dejamos pasar
  if (nuevoEstado === estadoAnterior) {
    return e.next();
  }

  // Máquina de estados exacta según el documento del parcial
  const transicionesPermitidas = {
    solicitada: ["en_diagnostico", "cancelada"],
    en_diagnostico: ["presupuestada"],
    presupuestada: ["aprobada", "rechazada"],
    aprobada: ["en_reparacion"],
    en_reparacion: ["lista"],
    lista: ["entregada"],
  };

  const permitidos = transicionesPermitidas[estadoAnterior] || [];

  // Si el salto no está permitido, lanzamos el error
  if (!permitidos.includes(nuevoEstado)) {
    throw new BadRequestError(
      `Transición no permitida: de "${estadoAnterior}" a "${nuevoEstado}"`,
    );
  }

  return e.next();
}, "ordenes");
