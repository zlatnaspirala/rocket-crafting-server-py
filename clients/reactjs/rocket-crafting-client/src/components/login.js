import {notify} from '../pure-components/notify';
import React from 'react';

export class RocketLogin extends React.Component {

  refEmailLogin = React.createRef();
  refPasswordLogin = React.createRef();

  constructor(arg) {
    super()
    console.log("arg", arg.net.socket.send)
  }

  componentDidMount() {
    console.log('RocketCrafting RocketLogin componets loaded.')
  }

  login = () => {
    notify.show("LOGIN")
    var data = {
      action: "LOGIN",
      userLoginData: {
        password: this.refPasswordLogin.current.value,
        email: this.refEmailLogin.current.value
      }
    }
    this.props.net.socket.send(JSON.stringify(data))
  }

  non() {}

  render() {
    return (
      <div className="myForms gradient-background">
        <h3>LOGIN FORM</h3>
        <div style={{height: "80px", margin: "5px 5px 5px 5px", padding: "5px 5px 5px 5px", border: "solid 1px rgb(153 153 153)"}}>
          <label>Detail:</label>
          <textarea onChange={(e) => this.non(e)} value='var data = { action: "LOGIN", userLoginData: { password: this.refPasswordLogin.current.value, email: this.refEmailLogin.current.value } }   this.props.net.socket.send(JSON.stringify(data))' >
          </textarea>
        </div>
        <input onChange={(e) => this.non(e)} ref={this.refEmailLogin} type="email" />
        <input onChange={(e) => this.non(e)} ref={this.refPasswordLogin} type="password" />
        <button onClick={this.login} >Login</button>
      </div>
    );
  }
}
