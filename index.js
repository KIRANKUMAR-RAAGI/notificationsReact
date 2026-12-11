const Notification = props => {
  //  Write your code here.
  const {imgUrl, notificationText, className} = props
  return (
    <div className={`bg-container ${className}`}>
      <img src={imgUrl} className='image' />
      <p className='notofication-text'>{notificationText}</p>
    </div>
  )
}

const element = (
  //  Write your code here.
  <div className='Notification-container'>
    <h1 className='heading'>Notifications</h1>
    <div className='list-container'>
      <Notification
        imgUrl='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
        notificationText='Information Message'
        className='information'
      />
      <Notification
        imgUrl='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
        notificationText='Success Message'
        className='success'
      />
      <Notification
        imgUrl='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
        notificationText='Warning Message'
        className='warning'
      />
      <Notification
        imgUrl='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
        notificationText='Error Message'
        className='error'
      />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
