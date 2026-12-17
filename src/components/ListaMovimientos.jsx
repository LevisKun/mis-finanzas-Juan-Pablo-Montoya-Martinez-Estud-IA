import { useState } from 'react'

function MontoEditable({ movimiento, editarMonto, mostrarPesos }) {
  const [editando, cambiarEdicion] = useState(false)
  const etiqueta = 'Editar monto de ' + movimiento.descripcion

  function guardar(evento) {
    const campo = evento.currentTarget
    if (campo.validity.valid && campo.valueAsNumber !== movimiento.monto) {
      editarMonto(movimiento.id, campo.valueAsNumber)
    }
    cambiarEdicion(false)
  }

  function usarTeclado(evento) {
    const campo = evento.currentTarget
    if (evento.key === 'Escape') {
      campo.value = movimiento.monto
      campo.blur()
    }
    if (evento.key === 'Enter' && campo.reportValidity()) campo.blur()
  }

  if (editando) {
    return (
      <input type="number" defaultValue={movimiento.monto} min="0.01" step="0.01"
        aria-label={etiqueta} autoFocus required onKeyDown={usarTeclado} onBlur={guardar} />
    )
  }

  return (
    <button className="monto" aria-label={etiqueta} onClick={() => cambiarEdicion(true)}>
      {movimiento.tipo === 'gasto' ? '−' : '+'}{mostrarPesos(movimiento.monto)}
    </button>
  )
}

export default function ListaMovimientos({ movimientos, eliminarMovimiento, editarMonto, mostrarPesos }) {
  return (
    <section className="panel historial">
      <h2>Movimientos registrados</h2>
      {movimientos.length === 0 ? (
        <div className="vacio">
          <span className="libreta" aria-hidden="true" />
          <strong>Aún no hay movimientos</strong>
        </div>
      ) : (
        <ul>
          {movimientos.map((movimiento) => (
            <li key={movimiento.id}>
              <div className="detalle">
                <strong>{movimiento.descripcion}</strong>
                <span>{movimiento.tipo === 'ingreso' ? 'Ingreso' : 'Gasto'}</span>
              </div>
              <div className={'importe ' + movimiento.tipo}>
                <MontoEditable movimiento={movimiento} editarMonto={editarMonto} mostrarPesos={mostrarPesos} />
              </div>
              <button className="eliminar" onClick={() => eliminarMovimiento(movimiento.id)}
                aria-label={'Eliminar ' + movimiento.descripcion}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
