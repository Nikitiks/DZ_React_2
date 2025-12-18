import './App.css'
import React from 'react';
import { useState } from 'react';
import { Component } from 'react';
function App() {

  return (
    <>
      <ColorChanger colors = {['red', 'blue','black']}/>
      <ButtonWithLimit limit={4}/>
      <DataLoader />
    </>
  )
}

export default App


class ColorChanger extends React.Component{
constructor(props){
  super(props);
  this.state = {
    color : 'white',
  };
}


  hundleChangeColor = (e) => {
    this.setState(()=>({color: e.target.value}))
  }

  render(){
    return(
      <div style={{backgroundColor: this.state.color, padding:'50px'}}>
        <select onChange={this.hundleChangeColor} name="colors" id="colors">
          {this.props.colors.map(c => (
            <option  key={c} value={c}>{c}</option>
          ))}
        </select>
        
      </div>
    )
  }
}

function ButtonWithLimit({limit}){
  const [clicks, setClicks] = useState(0);

const isDisabled = clicks >= limit;
  return(
    <>
      <h1>Clicked: {clicks}</h1>
      <button onClick={() => setClicks(clicks+1)} disabled={isDisabled}>{isDisabled ? "Disabled" : "Click"}</button>
    </>
  )
}

class DataLoader extends React.Component{
  constructor(props){
    super(props)
    this.state = {
      isLoading : true,
    };
  }

  componentDidMount(){
    setTimeout(()=>{
      this.setState(()=>({isLoading: false}))
    },2000);
  }

  render(){
    return(
    <h1>{this.state.isLoading ? "Загрузка...": "Данные загружены!"}</h1>
  )
  }
}