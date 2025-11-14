import { useState } from "react";
import "./App.css";
// import CalendarComponent from "./components/CalendarComponent";
import CalendarComponent2 from "./components/CalenderComponent2";
import Demo from "./components/Demo";
import InputField from "./components/InputField";

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  return (
    <>
      {/* <CalendarComponent/>
       */}
       <CalendarComponent2/>
      {/* <Demo /> */}
      {/* <InputField
        label="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p>Typed: {name}</p>
      <InputField
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
      />
<p>email:{email} </p>
      <InputField
        label="Age"
        type="number"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
        placeholder="Enter your age"
      />
      <p>age: {age} </p>

      <InputField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter password"
      />
      <p>password : {password} </p> */}
    </>
  );
}

export default App;
