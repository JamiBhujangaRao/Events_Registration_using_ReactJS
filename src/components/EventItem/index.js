import './index.css'

const EventItem = props => {
  const {details, onEventClicked} = props
  const {id, imageUrl, name, location} = details

  const onClickedItem = () => {
    onEventClicked(id)
  }

  return (
    <li className="list-item" onClick={onClickedItem}>
      <button className="event-container" type="button">
        <img className="event-image" alt="event" src={imageUrl} />
        <p className="event-name">{name}</p>
        <p className="event-location">{location}</p>
      </button>
    </li>
  )
}

export default EventItem
