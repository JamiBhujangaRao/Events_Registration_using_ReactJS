import {Component} from 'react'
import './index.css'

const eventStatus = {
  yetToRegister: 'YET_TO_REGISTER',
  registerd: 'REGISTERED',
  registretionsClosed: 'REGISTRATIONS_CLOSED',
}

class ActiveEventRegistrationDetails extends Component {
  onClicktoRegister = () => {
    const {onRegister} = this.props
    onRegister()
  }

  toRegister = () => (
    <div className="event-status-container">
      <img
        className="yet-to-register-image"
        alt="yet to register"
        src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
      />
      <p className="register-description">
        A live performance brings so much to your relationship with dance.
        Seeing dance live can often make you fall totally in love with this
        beautiful art form.
      </p>
      <button
        className="register-btn"
        type="button"
        onClick={this.onClicktoRegister}
      >
        Register Here
      </button>
    </div>
  )

  alreadyRegistered = () => (
    <div className="event-status-container">
      <img
        className="already-registerd-img"
        alt="registered"
        src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
      />
      <h1 className="registred-status">
        You have already registered for the event
      </h1>
    </div>
  )

  registrationsClosed = () => (
    <div className="event-status-container">
      <img
        className="closed"
        alt="registrations closed"
        src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
      />
      <h1 className="about">Registrations Are Closed Now!</h1>
      <p className="closed-msg">
        Stay tuned. We will reopen the registrations soon!
      </p>
    </div>
  )

  render() {
    const {details} = this.props
    const {registrationStatus} = details
    console.log(details)

    switch (registrationStatus) {
      case eventStatus.yetToRegister:
        return this.toRegister()
      case eventStatus.registerd:
        return this.alreadyRegistered()
      case eventStatus.registretionsClosed:
        return this.registrationsClosed()
      default:
        return null
    }
  }
}

export default ActiveEventRegistrationDetails
