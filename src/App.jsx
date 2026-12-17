
import { useState } from 'react'
import './App.css'

function App() {
  const [tytul, setTytul] = useState('')
  const [rodzaj, setRodzaj] = useState('')

  const dodaj = (e) => {
    e.preventDefault()

    console.log({
      tytul: tytul,
      rodzaj: Number(rodzaj)
    })
  }

