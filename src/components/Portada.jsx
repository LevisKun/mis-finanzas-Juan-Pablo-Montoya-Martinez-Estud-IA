import './portada.css'

export default function Portada() {
  return (
    <div className="portada">
      <header className="portada-barra">
        <span className="marca"><span className="libreta" aria-hidden="true" />Mis Finanzas</span>
        <span className="divisa">Pesos colombianos <b>COP</b></span>
      </header>
      <main className="portada-centro">
        <div className="presentacion">
          <h1>Tu dinero,<br /><em>en orden.</em></h1>
          <p>Registra tus ingresos y gastos, y consulta cuánto tienes disponible.</p>
          <a className="entrar" href="#registro">Abrir mi registro <span aria-hidden="true">→</span></a>
        </div>
        <div className="portada-imagen">
          <img src="/portada.jpg" alt="" />
        </div>
      </main>
      <footer className="portada-pie">Un proyecto de <strong>Juan Pablo Montoya</strong></footer>
    </div>
  )
}
