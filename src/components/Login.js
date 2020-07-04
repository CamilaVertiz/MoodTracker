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
      <div class="container">
        <div class="row">
          <div class="col-6 mx-auto">
            <div class="card py-4">
              <h3 class="text-center py-2">Login</h3>
              <form class="mx-auto" onSubmit={handleSubmit}>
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
                <div class="text-center py-2">
                   <button class="btn btn-primary">Submit</button>
                </div>
              </form>
            </div>
          </div>
        </div>
    </div>
  );
};

export default Login