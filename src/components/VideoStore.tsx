'use client'

import { useRef, useState } from 'react'
import { FiX } from 'react-icons/fi'

export default function VideoStore() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [movies, setMovies] = useState<string[]>([])

  return (
    <>
      <button
        type="button"
        className="disk"
        aria-haspopup="dialog"
        title="Abrir a videolocadora de 1998"
        onClick={() => dialog.current?.showModal()}
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
          <path fillRule="evenodd" d="M1 1h12v1h1v1h1v12H1z M4 2v4h7V2z M3 9v5h10V9z M8 3h2v2H8z M5 10h6v1H5z M5 12h4v1H5z" />
        </svg>
        locadora.exe
      </button>
      <dialog
        ref={dialog}
        className="video-store"
        aria-labelledby="store-title"
        onClose={() => {
          dialog.current?.querySelector('form')?.reset()
          setMovies([])
        }}
      >
        <div className="store-bar">
          <span>C:&#92;1998&#92;locadora.exe</span>
          <button type="button" aria-label="Fechar videolocadora" onClick={() => dialog.current?.close()}>
            <FiX aria-hidden="true" />
          </button>
        </div>
        <div className="store-body">
          <h2 id="store-title">Videolocadora 98</h2>
          <p>Meu primeiro programa era um cadastro de videolocadora. Vamos ver se agora funciona?</p>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              const input = event.currentTarget.elements.namedItem('title') as HTMLInputElement
              setMovies([input.value.trim(), ...movies])
              input.value = ''
              input.focus()
            }}
          >
            <label htmlFor="movie">Nome do filme</label>
            <input id="movie" name="title" required pattern=".*\S.*" maxLength={60} autoComplete="off" />
            <button type="submit">Cadastrar fita</button>
          </form>
          <p role="status">
            {movies.length > 0 && `Fita ${movies.length} cadastrada! Essa eu devia pro Anderson de 1998.`}
          </p>
          {movies.length > 0 && (
            <ol aria-label="Fitas cadastradas" reversed>
              {movies.map((movie, index) => <li key={movies.length - index}>{movie}</li>)}
            </ol>
          )}
        </div>
      </dialog>
    </>
  )
}
