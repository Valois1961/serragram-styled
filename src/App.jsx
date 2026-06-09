import { useState, useEffect } from "react";
import styled from "styled-components";
import banner from "./assets/p1.png";

const Input = styled.input`
  padding: 12px;
  border: 1px solid #dbdbdb;
  border-radius: 8px;
  font-size: 16px;
`;

const Botao = styled.button`
  padding: 12px;
  border: none;
  border-radius: 8px;
  background-color: #0095f6;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
`;

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 50px;
`;

const Banner = styled.img`
  width: 550px;
  height: auto;
  margin-left: 40px;
`;

const Linha = styled.div`
  width: 2px;
  height: 100vh;
  background-color: #dbdbdb;
`;

const Card = styled.div`
  width: 350px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Logo = styled.h1`
  font-size: 48px;
  font-weight: bold;
  text-align: left;
`;

const Serra = styled.span`
  color: #0095f6;
`;

const Gram = styled.span`
  color: #8a3ab9;
`;

function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [logado, setLogado] = useState(false);

  useEffect(() => {
    if (logado) {
      console.log("Usuário logado no SerraGram");
    }
  }, [logado]);

  function fazerLogin() {
    setLogado(true);
  }

  return (
    <Container>
      <Banner src={banner} alt="SerraGram" />

      <Linha />

      <Card>
        <Logo>
          <Serra>Serra</Serra>
          <Gram>Gram</Gram>
        </Logo>

        <h2>Entrar no SerraGram</h2>

        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <Botao onClick={fazerLogin}>Entrar</Botao>

        {logado && (
          <div>
            <hr />

            <h2>Login realizado com sucesso!</h2>

            <p>
              Email informado: <strong>{email}</strong>
            </p>

            <p>
              Senha informada: <strong>{senha}</strong>
            </p>

            <p>Usuário logado no SerraGram.</p>
          </div>
        )}
      </Card>
    </Container>
  );
}

export default App;