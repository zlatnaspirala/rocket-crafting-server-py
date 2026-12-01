import {notify} from '../pure-components/notify';
import React from 'react';

export class RocketRegisterConfirm extends React.Component {

  refEmailConfirm = React.createRef();
  refTokenConfirm = React.createRef();

  constructor(arg) {
    super()
    console.log("arg", arg)
  }
  componentDidMount() {
    console.log('RocketCrafting Account componets loaded.')
  }

  register() {
    notify.show("CONFIRMATION")
    var data = {
      action: "CONFIRMATION",
      userRegData: {
        token: this.refTokenConfirm.current.value,
        email: this.refEmailConfirm.current.value
      }
    };
    this.props.net.socket.send(JSON.stringify(data))
  }

  non() {}

  render() {
    return (
      <div className="myForms gradient-background">
        <h3>REGISTER CONFIRMATION FORM</h3>
        <input onChange={(e) => this.non(e)} ref={this.refEmailConfirm} type="email"/>
        <input onChange={(e) => this.non(e)} ref={this.refTokenConfirm} type="password"/>
        <button onClick={this.register}>Confirm</button>
      </div>
    );
  }
}
