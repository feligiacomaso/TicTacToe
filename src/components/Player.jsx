import { useRef, useState } from 'react';

export default function Player({
  initialName,
  avatar,
  symbol,
  isActive,
  onChangeName,
  stats
}) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);
  const [avatarActual, setAvatarActual] = useState(avatar);
  const selectorImagenRef = useRef(null);
  const [mostrarMensajeAvatar, setMostrarMensajeAvatar] = useState(false);
  const [mostrarCambioAvatar, setMostrarCambioAvatar] = useState(false);
  function handleAvatarClick() {
  selectorImagenRef.current.click();
}

function handleAvatarChange(event) {
  const archivoSeleccionado = event.target.files[0];

  if (archivoSeleccionado) {
    const lector = new FileReader();

    lector.onload = () => {
      setAvatarActual(lector.result);
    };

    lector.readAsDataURL(archivoSeleccionado);
  }
}
  function handleEditClick() {
    setIsEditing((editing) => !editing);

    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  let editablePlayerName = <span className="player-name">{playerName}</span>;
  // let btnCaption = 'Edit';

  if (isEditing) {
    editablePlayerName = (
      <input type="text" required value={playerName} onChange={handleChange} />
    );
    // btnCaption = 'Save';
  }

  return (
  <li className={isActive ? 'active' : undefined}>
    <div className="player-info">
      <div
        className="avatar-container"
        onMouseEnter={() => setMostrarMensajeAvatar(true)}
        onMouseLeave={() => setMostrarMensajeAvatar(false)}
        >
        <img
          className="player-avatar"
          src={avatarActual}
          alt={`Avatar de ${playerName}`}
          onClick={() => setMostrarCambioAvatar(true)}
        />
  
        {mostrarMensajeAvatar && (
          <div className="avatar-mensaje">
            <div className="avatar-estadisticas">
              <p>Victorias: {stats.victorias}</p>
              <p>Empates: {stats.empates}</p>
            </div>
          </div>
        )}
  
        {mostrarCambioAvatar && (
          <div className="avatar-confirmacion">
            <p>¿Deseás cambiar la imagen de tu avatar?</p>
      
            <div className="avatar-botones">
              <button
                type="button"
                onClick={() => {
                  setMostrarCambioAvatar(false);
                  handleAvatarClick();
                }}
              >
                Sí
              </button>
      
              <button
                type="button"
                onClick={() => setMostrarCambioAvatar(false)}
              >
                No
              </button>
            </div>
          </div>
        )}
  
        <input
          ref={selectorImagenRef}
          type="file"
          accept="image/*"
          onChange={handleAvatarChange}
          style={{ display: 'none' }}
        />
      </div>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
    </div>
    <button onClick={handleEditClick}>
      {isEditing ? 'Save' : 'Edit'}
    </button>
  </li>
);
}
