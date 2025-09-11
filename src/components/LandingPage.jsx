import React from 'react'
import { Link } from 'react-router-dom'

export default function LandingPage(){
  return (
    <div className="">

      {/* hero */}
      <section className="relative py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="relative flex items-center">

            <img
              src="/garden-tracker-logo.svg"
              alt="Garden Tracker Logo"
              className="w-56 h-56 -ml-6"
            />


            <div className="relative -ml-10">
              <div className="bg-slatey/40 rounded-[48%] px-8 py-8 w-[380px] h-[160px] flex flex-col justify-center">
                <h1 className="text-3xl font-semibold tracking-tight text-plum">
                  Garden tracker.
                </h1>
                <Link
                  to="/map"
                  className="mt-4 self-start rounded-full px-4 py-2 bg-fern text-white text-sm shadow hover:opacity-90 focus-visible:outline focus-visible:outline-2"
                >
                  Start planting!
                </Link>
              </div>
            </div>
          </div>

          <hr className="my-10 border-slate-300" />

    
          <div className="space-y-10">
            {[
              {title:'Plant library',desc:'Record all plants and care instructions'},
              {title:'Map',desc:'Add the location of specific plants'},
              {title:'Notepad',desc:'For general thoughts and reminders'},
            ].map((f,i)=>(
              <div key={i} className="flex items-start gap-6">
                <img src="/garden-tracker-logo.svg" alt="Feature icon" className="w-10 h-10" />
                <div>
                  <div className="font-semibold">{f.title}</div>
                  <p className="text-sm text-slate-700 max-w-md">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <hr className="my-10 border-slate-300" />

          <p className="text-lg">A digital map and library of your garden.</p>

          <div className="mt-6 rounded-2xl overflow-hidden shadow">
            <img
              src="/garden-placeholder.png"
              alt="Garden placeholder"
              className="w-full h-64 object-cover"
            />
          </div>

          <div className="py-10 grid place-items-center">
            <div className="flex items-center gap-4">
              <img src="/garden-tracker-logo.svg" alt="Footer logo" className="w-10 h-10" />
              <div className="text-2xl font-semibold text-plum">Garden tracker.</div>
            </div>
          </div>

          {/* bottom square pattern */}
          <div className="grid grid-cols-8">
            {[...'abcdefgh'].map((_,i)=>(
              <div key={i} className={"h-10 " + (i%2===0 ? "bg-sky" : "bg-fern")}></div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
