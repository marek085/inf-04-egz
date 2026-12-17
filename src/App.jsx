
import { useState } from 'react'
import './App.css'

/****************************************************
nazwa klasy: App
pola:
    tytul -> przechowuje tytuł filmu
    rodzaj -> przechowuje wybrany rodzaj filmu

metody:
    dodaj(e) -> nie zwraca wartości, obsługuje
                wysłanie formularza i wyświetla
                dane filmu w konsoli

informacje:
    Komponent umożliwia wpisanie tytułu filmu,
    wybranie jego rodzaju oraz dodanie danych
    poprzez formularz.

autor:
    <marek>
****************************************************/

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

  return (
    <div className="container mt-4">
      <form onSubmit={dodaj}>
        <div className="mb-3">
          <label htmlFor="tytul" className="form-label">
            Tytuł filmu
          </label>

          <input
            type="text"
            id="tytul"
            className="form-control"
            value={tytul}
            onChange={(e) => setTytul(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="rodzaj" className="form-label">
            Rodzaj
          </label>

          <select
            id="rodzaj"
            className="form-select"
            value={rodzaj}
            onChange={(e) => setRodzaj(e.target.value)}
          >
            <option value="" disabled></option>
            <option value="1">Komedia</option>
            <option value="2">Obyczajowy</option>
            <option value="3">Sensacyjny</option>
            <option value="4">Horror</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Dodaj
        </button>
      </form>
    </div>
  )
}

export default App
