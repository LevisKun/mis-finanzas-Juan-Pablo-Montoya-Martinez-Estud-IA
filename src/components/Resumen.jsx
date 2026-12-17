export default function Resumen({ movimientos, mostrarPesos }) {
  let ingresos = 0
  let gastos = 0

  for (const movimiento of movimientos) {
    if (movimiento.tipo === 'ingreso') {
      ingresos += movimiento.monto
    } else {
      gastos += movimiento.monto
    }
  }

  return (
    <section aria-labelledby="titulo-resumen">
      <h2 id="titulo-resumen">Resumen financiero</h2>
      <div className="totales">
        <article className="total ingreso">
          <h3><span className="simbolo" aria-hidden="true">↙</span>Ingresos</h3>
          <strong>{mostrarPesos(ingresos)}</strong>
        </article>
        <article className="total gasto">
          <h3><span className="simbolo" aria-hidden="true">↗</span>Gastos</h3>
          <strong>{mostrarPesos(gastos)}</strong>
        </article>
        <article className="total saldo">
          <h3><span className="simbolo" aria-hidden="true">=</span>Saldo disponible</h3>
          <strong>{mostrarPesos(ingresos - gastos)}</strong>
        </article>
      </div>
    </section>
  )
}
