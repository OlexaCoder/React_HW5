import styled from "styled-components";
import Difficulty from "./Difficulty";

const Card = styled.div`
background: white;
padding: 20px;
margin: 15px auto;
width: 300px; 
border-radius: 12px;
transition: 0.2s;
display: flex;
flex-direction: column;
gap: 10px;

border: ${({difficulty}) => 
 difficulty === 3 ? "2px solid red" : "1px solid #ddd"};

&:hover {
transform: scale(1.03);
}
`;

const Title = styled.h2`
margin-bottom: 10px;
`;

const Recipe = ({title, description, difficulty})=> {
  return(
  <Card difficulty={difficulty}>
  <Title>{title}</Title>
  <p>{description}</p>
  <Difficulty level={difficulty}/>
  </Card>
  );
}; 

export default Recipe;