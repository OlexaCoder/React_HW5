import "./App.css";
import GlobalStyle from "./components/GlobalStyle";
import Recipe from "./components/Recipe";
import { recipes } from "./data";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <Container>
        {recipes.map((r) => (
          <Recipe
            key={r.id}
            title={r.title}
            description={r.description}
            difficulty={r.difficulty}
          />
        ))}
      </Container>
    </>
  );
}

export default App;