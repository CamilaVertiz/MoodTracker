import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const initialState = {
  email: 'example@example.com',
  password: '',
}

function callApi() {
  return new Promise(resolve => setTimeout(resolve, 1000))
}

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialState)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    callApi().then(() => navigate('/profile'))
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Email:
          <input value={form.email} name="email" onChange={handleChange} />
        </label>
      </div>
      <div>
        <label>
          Password:
          <input value={form.password} name="password" type="password" onChange={handleChange} />
        </label>
      </div>
      <button type="submit">Submit</button>
    </form>
  )
}
