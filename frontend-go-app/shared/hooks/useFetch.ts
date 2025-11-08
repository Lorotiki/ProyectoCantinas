import { useEffect, useState } from "react";
import axios from "axios";
import type { AxiosResponse, AxiosError } from "axios";

/**
 * Hook personalizado para realizar peticiones HTTP
 * @template T - Tipo genérico que define el tipo de datos que esperamos recibir
 * @param url - URL a la que se realizará la petición
 * @returns Objeto con los datos, estado de carga y errores
 */

export const useFetch = <T>(url: string) => {
  // Estado para almacenar los datos recibidos
  const [data, setData] = useState<T | null>(null);
  // Estado para controlar si la petición está en curso
  const [loading, setLoading] = useState(true);
  // Estado para almacenar mensajes de error
  const [error, setError] = useState<string | null>(null);

  // useEffect se ejecutará cada vez que cambie la URL
  useEffect(() => {
    axios
      // Realizamos una petición GET tipada con el tipo genérico T
      .get<T>(url)
      // Si la petición es exitosa, guardamos los datos
      .then((res: AxiosResponse<T>) => setData(res.data))
      // Si hay un error, guardamos el mensaje de error
      .catch((err: AxiosError) => setError(err.message))
      // Finalmente, indicamos que la carga ha terminado
      .finally(() => setLoading(false));
  }, [url]); // La dependencia url asegura que se reejecute cuando cambie la URL

  // Retornamos un objeto con los estados
  return { data, loading, error };
};
