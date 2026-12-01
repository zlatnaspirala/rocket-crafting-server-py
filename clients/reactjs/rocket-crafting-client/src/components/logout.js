import {notify} from '../pure-components/notify';
import React from 'react';

export class RocketLogout extends React.Component {
  refEmailLogout = React.createRef();
  refTokenLogout = React.createRef();
  constructor(arg) {
    super()
  }

  componentDidMount() {
    console.log('RocketCrafting Account componets loaded.')
  }

  logout = () => {
    notify.show("logout")
    var data = {
      action: "LOGOUT",
      userData: {
        token: this.refTokenLogout.current.value,
        email: this.refEmailLogout.current.value
      }
    }
    this.props.net.socket.send(JSON.stringify(data))
  }

  non() {}

  render() {
    return (
      <div className="myForms gradient-background">
        <h3>LOGOUT FORM</h3>
        <input onChange={(e) => this.non(e)} ref={this.refEmailLogout} type="email" value="zlatnaspirala@gmail.com" />
        <input onChange={(e) => this.non(e)} ref={this.refTokenLogout} type="password" />
        <button onClick={this.logout}>Logout</button>
      </div>
    );
  }
}