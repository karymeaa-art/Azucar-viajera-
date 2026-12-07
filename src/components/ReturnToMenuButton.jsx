function ReturnToMenuButton({ onClick }) {
  return (
    <button className="return-menu-button" type="button" onClick={onClick}>
      <span aria-hidden="true">←</span> VOLVER AL MENÚ
    </button>
  )
}

export default ReturnToMenuButton
