import React, { useState } from 'react'
import { X } from 'lucide-react';
const App = () => {
  const [title, setTitle] = useState(' ')
  const [description, setDescription] = useState(' ')
  const [notes, setNotes] = useState([])
  const submitHandler = (e) => {
    e.preventDefault()
    console.log(title, description)
    const copyNotes = [...notes]
    copyNotes.push({ title, description })
    setNotes(copyNotes)
    setTitle(' ')
    setDescription(' ')
  }
  const DeleteNote = (idx) => {
    const copyNotes = [...notes]
    copyNotes.splice(idx, 1)
    setNotes(copyNotes)
  }


  return (
    <div className='min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-slate-900 text-white'>
      <div className='mx-auto max-w-6xl px-6 py-10 lg:flex lg:gap-10'>
        <form onSubmit={(e) => {
          submitHandler(e)
        }} className='flex items-start flex-col gap-5 rounded-3xl border border-white/10 bg-zinc-950/60 p-8 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur lg:w-1/2'>
          <h1 className='text-4xl font-extrabold tracking-tight'>Add Note</h1>
          <input
            type="text"
            placeholder='Enter Note Heading'
            className='w-full rounded-2xl border border-white/15 bg-black/40 px-5 py-3 text-sm font-medium text-white placeholder:text-white/50 shadow-inner shadow-black/40 transition focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/30'
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
            }} />

          <textarea
            type="text"
            className='h-36 w-full resize-none rounded-2xl border border-white/15 bg-black/40 px-5 py-3 text-sm font-medium text-white placeholder:text-white/50 shadow-inner shadow-black/40 transition focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/30'
            placeholder='Enter Note Description'
            value={description}
            onChange={(e) => {
              setDescription(e.target.value)
            }}>
          </textarea>
          <button className='w-full rounded-2xl bg-emerald-400 px-5 py-3 font-semibold text-black shadow-[0_10px_25px_-12px_rgba(16,185,129,0.8)] transition hover:-translate-y-0.5 hover:bg-emerald-300'>Add Note</button>
        </form>
        <div className='mt-8 rounded-3xl border border-white/10 bg-zinc-950/60 p-8 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur lg:mt-0 lg:w-1/2'>
          <h1 className='text-4xl font-extrabold tracking-tight'>Recent Notes</h1>
          <div className='mt-6 flex flex-wrap gap-6 max-h-[560px] overflow-auto pr-2'>
            {notes.map(function (elem, idx) {
              return <div key={idx} className='relative h-56 w-44 rounded-2xl bg-[url("https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small_2x/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png")] bg-cover p-4 text-black shadow-[0_10px_25px_-18px_rgba(0,0,0,0.6)] transition hover:-translate-y-1'>
                <button onClick={() => {
                  DeleteNote(idx)
                }} className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white shadow-sm transition active:scale-95">
                  <X size={14} />
                </button>
                <h3 className='mt-8 ml-2 text-sm font-extrabold leading-tight'>{elem.title}</h3>
                <p className='mt-3 ml-2 text-xs font-semibold leading-relaxed text-gray-700'>{elem.description}</p>
              </div>
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
