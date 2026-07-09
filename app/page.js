import Image from "next/image";

export default function Home() {
  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1>Barbearia do Alfredo</h1>

      <p>
        Bem-vindo à Barbearia do Pietro! Trabalhamos com cortes modernos,
        barba e atendimento de qualidade para deixar você sempre no estilo.
      </p>

      <h2 style={{ marginTop: "40px" }}>Nossos Serviços</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "60px",
          marginTop: "30px",
        }}
      >
        <div>
          <Image
            src="/corte.jpg"
            alt="Corte de Cabelo"
            width={220}
            height={220}
          />
          <h3>Corte de Cabelo</h3>
          <p>
            <strong>R$ 35,00</strong>
          </p>
        </div>

        <div>
          <Image
            src="/barba.jpg"
            alt="Barba"
            width={220}
            height={220}
          />
          <h3>Barba</h3>
          <p>
            <strong>R$ 25,00</strong>
          </p>
        </div>
      </div>

      <h2 style={{ marginTop: "50px" }}>Tabela de Serviços</h2>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          fontSize: "18px",
        }}
      >
        <li>✂️ Corte + Barba - R$ 65,00</li>
        
      </ul>

      <p style={{ marginTop: "30px", fontSize: "18px" }}>
        Agende seu horário e venha conhecer nossa barbearia.
        Atendimento de segunda a sábado.
      </p>
    </main>
  );
}