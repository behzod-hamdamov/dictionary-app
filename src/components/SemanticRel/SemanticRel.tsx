import "./SemanticRel.scss";

interface IProps {
  semantic: string[];
  semanticName: string;
}

export const SemanticRel = ({ semantic, semanticName }: IProps) => {
  return (
    <div className="semantic-relationship">
      <h4>{semanticName}</h4>
      <ul>
        {semantic.map((text: string, i: number) => (
          <li key={i}>
            <span className="text">{text}</span>
            {i !== semantic.length - 1 ? <span> ,</span> : ""}
          </li>
        ))}
      </ul>
    </div>
  );
};
