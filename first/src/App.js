import React, { Component } from 'react'
import Profil from './Components/Profil'
import { Button } from 'react-bootstrap';
import NavBar from './Components/NavBar';



export default class App extends Component {
    constructor(props) {
    super(props);

    this.state = {
     
      show: false,
    };
  }

  toggle = () => {
    this.setState({show: !this.state.show})
  }
  render() {
    return (
      <>
       <NavBar userName="siwar"/> 
       <Button className='d-block mx-auto' onClick={this.toggle}>Show</Button>
       {this.state.show && <Profil exp1={5} exp2={3} birthYear={2003} />}
      </>
    )
  }
}

    
