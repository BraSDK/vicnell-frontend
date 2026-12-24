import { PLIEGOS_ESTANDAR, CORTES_ESTANDAR } from '../constants/formatosPapel';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { FormatoCorteService } from '../services/formatoCorteService';
import type { FormatoCorte } from '../types/formatoCorte';

export const useFormatosCorte = () => {
  const [formatos, setFormatos] = useState<FormatoCorte[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const cargarFormatos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await FormatoCorteService.obtenerTodos();
      setFormatos(data);
    } catch (error) {
      console.error('Error al cargar formatos de corte:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarFormatos();
  }, [cargarFormatos]);

  const pliegosPersonalizados = useMemo(
    () => formatos.filter((f) => f.tipo === 'pliego'),
    [formatos]
  );

  const cortesPersonalizados = useMemo(
    () => formatos.filter((f) => f.tipo === 'corte'),
    [formatos]
  );

  const todosPliegos = useMemo(
    () => [...PLIEGOS_ESTANDAR, ...pliegosPersonalizados],
    [pliegosPersonalizados]
  );

  const todosCortes = useMemo(
    () => [...CORTES_ESTANDAR, ...cortesPersonalizados],
    [cortesPersonalizados]
  );

  const crearFormato = async (nuevo: FormatoCorte) => {
    const creado = await FormatoCorteService.crear(nuevo);
    setFormatos((prev) => [...prev, creado].sort((a, b) => a.nombre.localeCompare(b.nombre)));
    return creado;
  };

  const actualizarFormato = async (id: number, datos: Partial<FormatoCorte>) => {
    const actualizado = await FormatoCorteService.actualizar(id, datos);
    setFormatos((prev) =>
      prev
        .map((f) => (f.id === id ? actualizado : f))
        .sort((a, b) => a.nombre.localeCompare(b.nombre))
    );
    return actualizado;
  };

  const eliminarFormato = async (id: number) => {
    await FormatoCorteService.eliminar(id);
    setFormatos((prev) => prev.filter((f) => f.id !== id));
  };

  return {
    formatos,
    pliegosPersonalizados,
    cortesPersonalizados,
    todosPliegos,
    todosCortes,
    loading,
    cargarFormatos,
    crearFormato,
    actualizarFormato,
    eliminarFormato,
  };
};