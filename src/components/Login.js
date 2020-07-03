import React, {useState} from 'react';
import { useHistory } from "react-router-dom";

function callApi() {
  return new Promise(resolve => {
    setTimeout(resolve, 1000);
  });
}

const initialState = {
  email: 'example@example.com',
  password: '',
};

const Login = () => {
  const history = useHistory();
  const [{ email, password }, setState] = useState(initialState);

  const clearState = () => {
    setState({ ...initialState });
  };

  const onChange = e => {
    const { name, value } = e.target;
    setState(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    callApi().then(history.push('/profile'));
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Email:
          <input value={email} name="email" onChange={onChange} />
        </label>
      </div>
      <div>
        <label>
          Password:
          <input value={password} name="password" type="password" onChange={onChange}/>
        </label>
      </div>
      <button>Submit</button>
    </form>
  );
};

export default Login