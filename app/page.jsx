"use client";

import { useState } from "react";
import "./globals.css";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <main className="container">

      <div className="hearts">
        ❤️ 💗 💕 ❤️ 💖 💗
      </div>

      {!open ? (
        <div 
          className="envelope"
          onClick={() => setOpen(true)}
        >
          <div className="flap"></div>

          <div className="letter-preview">
            💌
          </div>

          <p>
            Click to open
          </p>
        </div>
      ) : (

        <div className="paper">

          <div className="decor">
            🌸 💗 🌸
          </div>

          <h1>
            I'm Sorry 💌
          </h1>

          <p>
            I just wanted to say that I'm truly sorry.
            I know I lied to you and im so stupid for doing that.
            I know how much u hated that.

            <br/><br/>

            But still I thank you for being patient to me.
            I know Im not perfect, but i am trying my absolute best

            <br/><br/>

            In compensation I want you to take something i love or like 
            and make me delete it or destroy it.
            Im really serious about changing my ways. so in the future i can be better
            for me and for us

            <br/><br/>

            I'm sorry for everything.
            I hope we can smile together again. ❤️
          </p>


          <div className="signature">
            With love,
            <br/>
            Darrel 💗
          </div>


          <button onClick={() => setOpen(false)}>
            Close Letter 💌
          </button>

        </div>

      )}

    </main>
  );
}