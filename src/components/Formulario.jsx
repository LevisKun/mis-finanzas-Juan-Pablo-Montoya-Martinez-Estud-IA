import { useState } from 'react'

export default function Formulario({ agregarMovimiento }) {
  const [descripcion, cambiarDescripcion] = useState('')
  const [monto, cambiarMonto] = useState('')
  const [tipo, cambiarTipo] = useState('ingreso')
  const [error, cambiarError] = useState('')

  function registrar(evento) {
    evento.preventDefault()
    const valor = Number(monto)

    if (!descripcion.trim() || !tipo || !Number.isFinite(valor) || valor <= 0) {
      cambiarError('Escribe una descripción y un monto mayor que cero.')
      return
    }

    // Enviamos los datos al padre y limpiamos el formulario.
    agregarMovimiento(descripcion.trim(), valor, tipo)
    cambiarDescripcion('')
    cambiarMonto('')
    cambiarTipo('ingreso')
    cambiarError('')
  }

  return (
    <section className="panel">
      <h2>Registrar movimiento</h2>
      <form onSubmit={registrar}>
        <label>Descripción
          <input value={descripcion} onChange={(e) => cambiarDescripcion(e.target.value)}
            placeholder="Ej. Compra de mercado" required />
        </label>
        <label>Monto (COP)
          <input type="number" min="0.01" step="0.01" value={monto} placeholder="0"
            onChange={(e) => cambiarMonto(e.target.value)} required />
        </label>
        <label>Tipo
          <select value={tipo} onChange={(e) => cambiarTipo(e.target.value)} required>
            <option value="ingreso">Ingreso</option>
            <option value="gasto">Gasto</option>
          </select>
        </label>
        <button className="registrar" type="submit"><span aria-hidden="true">+</span> Registrar</button>
        {error && <p className="error" role="alert">{error}</p>}
      </form>
    </section>
  )
}
