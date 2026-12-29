import { Children, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// import StudentCard from './components/StudentCard'
// import Boolean from './components/Boolean'
// import String from './components/String'
// import Number from './components/Number'
// import Array from './components/Array'
// import Object from './components/Object'
// import FunctionProps from './components/FunctionProps'
// import Counter from './components/Counter'
// import ObjectNew from './components/ObjectNew'
// import ArrayNew from './components/ArrayNew'
// import Password from './components/Password'
// import InputName from './components/InputName'
// import Notification from './components/Notification'
// import LoginStatus from './components/LoginStatus'
// import ShareNameInput from './components/ShareNameInput'
// import DisplayShare from './components/DisplayShare'
import FunctionArray from './components/FunctionArray';
import ListBottomHandling from './components/ListBottomHandling';
import DeleteArray from './components/DeleteArray';
import ObjectState from './components/ObjectState';
import WithOutDependency from './components/WithOutDependency'
import EmptyDependency from './components/EmptyDependency'
import WithDependeny from './components/WithDependeny'
import AssignementDependency from './components/AssignementDependency'
import Timer from './components/Timer'





function App() {

  // const [name,setName] = useState("");
  // const [age,setAge] = useState('');

  // function handleClick() {
  //   alert("Shyaam is Smart");
  // }
  // function showMessage() {
  //   alert("Shushil is not Smart");
  // }

  return (

    <>
      {/* <String
    name = "Shushil Gharti"
    course = "BSc.CSIT"
    age = "22"
/>

    <Number
    age = {23}
    marks = {80}
    rollno = {16}
/>

    <h1>my name {name}</h1>
     <p>my age is {age}</p>
     <p>sum {a}+{b}is {a+b}</p>
     <p>multiply {a}+{b}is{a*b}</p>


        <StudentCard
        name = "Rohit Sharma"
        age = {35}
        course = {"Batsman"} /> 


       <Boolean
        isActive = {true}
        isPass = {false}
        isAvailable = {true}
        /> 

      <Array
    
       Skills ={["shushil","shyam","tej","krish"]}
       Subject = {["DBMS","DSA", "STAT-II","COA","NM"]}
       Number = {[45,17,33,63]}
      /> 
      <Object
        Student={{
          Name: "Kaluwa Gharti",
          Course: "BSc.CSIT",
          Age: "45"
        }}
      />
      <FunctionProps
        handleClick={handleClick}
        showMessage={showMessage}
      />
     <Children>
      <h3>Kelly</h3>
      <p>CEO of Family</p>
      <button>Read More</button>
     </Children>  */}
{/* 
      <Counter />
      <ObjectNew
        Spiderman={{
          name: "Peter Parker",
          strength: "Superior Strength",
          sense: "Heighten Senser",
          dna: "Eracnate DNA"
        }}
      />
      <ArrayNew
        Movies = {["Spiderman Home Coming", "Spiderman Far From Home", "Spiderman No Way Home", "Spiderman Brand New Day"]}
      /> */}
      {/* <ShareNameInput
      name={name}
      setName={setName}
      age= {age}/>
      <DisplayShare name={name}/> */}
   
      {/* <LoginStatus/> */}
      {/* <Notification/> */}
      {/* <Password/>
      <InputName/> */}
  <FunctionArray/>
  <ListBottomHandling/>
  <DeleteArray/>
  <ObjectState/>
<WithOutDependency/>
<EmptyDependency/>
<WithDependeny/>
<AssignementDependency/>
<Timer/>

</>
    )
}
export default App;