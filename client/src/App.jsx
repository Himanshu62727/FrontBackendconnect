import axios from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {
  const [data, setData] = useState('')

  useEffect(() => {
    const getData = async () => {
      const res = await axios.get('http://localhost:3000')
      setData(res.data)   // ✅ only data
    } 
    getData()
  }, [])

  return (
    <div>
      {data}
      <h1>Form</h1>
      </div>
  )
}

export default App;