import styled from "styled-components";

const Badge = styled.span`
  padding: 6px 12px;
  border-radius: 10px;
  color: white;
  font-weight: bold;
  background: ${({ level }) => {
    if (level === 0) return "green";
    if (level === 1) return "orange";
    if (level === 3) return "red";
    return "gray";
  }};
`;

const Difficulty = ({ level }) => {
  return <Badge level={level}> Level {level}</Badge>;
};

export default Difficulty;
