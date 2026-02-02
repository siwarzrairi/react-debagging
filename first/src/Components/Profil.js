 import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
 export default class Profil extends Component {
   
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: "Siwar Zrairi",
        bio: "Frontend developer, React learner",
        imgSrc:
          "https://www.shutterstock.com/image-illustration/ilustration-beautiful-latina-girl-curly-600nw-2403749915.jpg",
        profession: "Web Developer",
      },
      time: 0,
    };
      

  }

  // lifecycle
  componentDidMount() {
    setInterval(() => {
      this.setState(() => ({
        time: this.state.time + 1,
      }));
    }, 1000);
    
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { Person, time } = this.state;

    let thisYear = new Date().getFullYear()

    console.log(thisYear)

    return (
      <div className="container mt-3 text-center">
<p className="text-muted">
          Time since component mounted: {time} seconds
        </p>
      

          <div className="card mx-auto" style={{ width: "18rem" }}>
            <img
              src={Person.imgSrc}
              className="card-img-top"
              alt="profile"
            />
            <div className="card-body">
              <h5 className="card-title">{Person.fullName}</h5>
              <p className="card-text">{Person.bio}</p>
              <p className="text-secondary">{Person.profession}</p>
              <p className="text-secondary">Experience: {this.props.exp1 + this.props.exp2}</p>
              <p className="text-secondary">Age: {thisYear - this.props.birthYear}</p>
            </div>
          </div>
        
      </div>
       
    );
}}