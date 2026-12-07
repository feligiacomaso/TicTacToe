export default function Log({ turns }) {
  return (
    <ol id="log">
      {/* Recorre todas las jugadas y muestra quién seleccionó cada casilla. */}
      {turns.map((turn) => (
        <li key={`${turn.square.row}${turn.square.col}`}>
          {turn.player} selected {turn.square.row},{turn.square.col}
        </li>
      ))}
    </ol>
  );
}
