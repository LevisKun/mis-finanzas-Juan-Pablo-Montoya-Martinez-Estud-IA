import { useEffect, useState } from 'react'
import Resumen from './components/Resumen.jsx'
import Formulario from './components/Formulario.jsx'
import ListaMovimientos from './components/ListaMovimientos.jsx'
import Portada from './components/Portada.jsx'

const clave = 'mis-finanzas-movimientos'

function leerMovimientos() {
  try {
    const guardados = JSON.parse(localStorage.getItem(clave))
    return Array.isArray(guardados) ? guardados : []
  } catch {
    return []
  }
}

function mostrarPesos(monto) {
  return monto.toLocaleString('es-CO', {
    style: 'currency', currency: 'COP', minimumFractionDigits: 0,
  })
}

export default function App() {
  const [movimientos, cambiarMovimientos] = useState(leerMovimientos)
  const [verRegistro, cambiarVista] = useState(window.location.hash === '#registro')

  useEffect(() => {
    function actualizarVista() {
      cambiarVista(window.location.hash === '#registro')
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', actualizarVista)
    return () => window.removeEventListener('hashchange', actualizarVista)
  }, [])

  useEffect(() => {
    localStorage.setItem(clave, JSON.stringify(movimientos))
  }, [movimientos])

  function agregarMovimiento(descripcion, monto, tipo) {
    const nuevo = { id: crypto.randomUUID(), descripcion, monto, tipo }
    cambiarMovimientos((actuales) => [nuevo, ...actuales])
  }

  function editarMonto(id, monto) {
    cambiarMovimientos((actuales) => actuales.map((movimiento) =>
      movimiento.id === id ? { ...movimiento, monto } : movimiento
    ))
  }

  function eliminarMovimiento(id) {
    cambiarMovimientos((actuales) => actuales.filter((movimiento) => movimiento.id !== id))
  }

  if (!verRegistro) return <Portada />

  return (
    <>
      <header className="cabecera">
        <div className="barra">
          <h1><span className="libreta" aria-hidden="true" />Mis Finanzas</h1>
          <div className="enlaces-registro">
            <span className="moneda">Pesos colombianos <b>COP</b></span>
            <a className="volver-inicio" href="#inicio">← Inicio</a>
          </div>
        </div>
      </header>
      <main>
        <Resumen movimientos={movimientos} mostrarPesos={mostrarPesos} />
        <Formulario agregarMovimiento={agregarMovimiento} />
        <ListaMovimientos movimientos={movimientos} eliminarMovimiento={eliminarMovimiento}
          editarMonto={editarMonto} mostrarPesos={mostrarPesos} />
      </main>
    </>
  )
}
