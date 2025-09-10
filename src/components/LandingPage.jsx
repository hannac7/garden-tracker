import React from 'react'
import { Link } from 'react-router-dom'

function FlowerIcon({className=''}){
  return (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      <circle cx="50" cy="50" r="10"/>
      {[...Array(8)].map((_,i)=>{
        const angle = (i*45) * Math.PI/180
        const x = 50 + Math.cos(angle)*30
        const y = 50 + Math.sin(angle)*30
        return <ellipse key={i} cx={x} cy={y} rx="8" ry="18" transform={`rotate(${i*45} ${x} ${y})`} />
      })}
    </svg>
  )
}

export default function LandingPage(){
  return (
    <div className="">
      {/* hero */}
      <section className="relative py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="relative flex items-center">
            {/* big left flower */}
            <div className="w-56 h-56 rounded-full bg-sky/60 grid place-items-center -ml-6">
              <FlowerIcon className="w-36 h-36 text-fern/90" />
            </div>

            {/* title bubble */}
            <div className="relative -ml-10">
              <div className="bg-slatey/40 rounded-[48%] px-8 py-8 w-[380px] h-[160px] flex flex-col justify-center">
                <h1 className="text-3xl font-semibold tracking-tight text-plum">
                  Garden tracker.
                </h1>
                <Link
                  to="/map"
                  className="mt-4 self-start rounded-full px-4 py-2 bg-fern text-white text-sm shadow hover:opacity-90 focus-visible:outline focus-visible:outline-2"
                  >
                  Get started
                </Link>
              </div>
            </div>
          </div>

          {/* divider */}
          <hr className="my-10 border-slate-300" />

          {/* three features */}
          <div className="space-y-10">
            {[
              {title:'Plant library',desc:'Record all plants and care instructions'},
              {title:'Map',desc:'Add the location of specific plants'},
              {title:'Notepad',desc:'For general thoughts and reminders'},
            ].map((f,i)=>(
              <div key={i} className="flex items-start gap-6">
                <div className="w-10 h-10 rounded-full bg-sky/70 grid place-items-center">
                  <FlowerIcon className="w-5 h-5 text-fern" />
                </div>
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
            <img src="/garden-placeholder.png" alt="Garden placeholder" className="w-full h-64 object-cover"/>
          </div>

          <div className="py-10 grid place-items-center">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-sky/70 grid place-items-center">
                <FlowerIcon className="w-5 h-5 text-fern" />
              </div>
              <div className="text-2xl font-semibold text-plum">Garden tracker.</div>
            </div>
          </div>

          {/* bottom pattern */}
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