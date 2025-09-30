import React from 'react'

const Popup = ({ msg1 = "", msg2 = "", activator = "" }) => {
  return (
        <div id="popup" className={activator}>
          <div className="popup_box active">
            <span className="popup_wrap">
              <p className="popup_icon">X</p>
            </span>
            <p id="msg1" className="popup_msg">
              {msg1}
            </p>
            <p id="msg2" className="popup_msg">
              {msg2}
            </p>
          </div>
        </div>
  )
}

export default Popup
