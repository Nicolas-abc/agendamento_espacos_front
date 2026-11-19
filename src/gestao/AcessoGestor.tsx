import { createContext, useCallback, useContext, type ReactNode } from 'react'
import { espacosGerenciados, type EspacoGestao } from './api'
import { useConsulta } from './consulta'
import type { UsuarioAutenticado } from '../types/autenticacao'

const Contexto = createContext<{
  administrador: boolean
  espacos?: EspacoGestao[]
  erro?: string
  atualizar: () => void
} | null>(null)

export function AcessoGestor({ usuario, children }: { usuario: UsuarioAutenticado; children: ReactNode }) {
  const { id, perfil } = usuario
  const carregar = useCallback((signal: AbortSignal) => espacosGerenciados(id, perfil, signal), [id, perfil])
  const { dados, erro, atualizar } = useConsulta(carregar, true)
  return <Contexto.Provider value={{ administrador: perfil === 'Administrador', espacos: dados, erro, atualizar }}>
    {children}
  </Contexto.Provider>
}

export const useAcessoGestor = () => useContext(Contexto)
