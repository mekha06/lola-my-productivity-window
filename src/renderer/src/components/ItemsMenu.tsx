
type ItemsMenuProps = {
  onSelect: (item: string) => void
}

function ItemsMenu({ onSelect }: ItemsMenuProps): React.JSX.Element {
  const items = ['Navigate', 'Learn', 'Remind']

  return (
    <div className="items-menu">
      <h3>ITEMS</h3>

      <div className="items-list">
        {items.map((item) => (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className="item-button"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}

export default ItemsMenu
