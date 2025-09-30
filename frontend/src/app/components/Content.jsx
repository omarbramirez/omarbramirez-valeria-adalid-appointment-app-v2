'use client'
import React,{useEffect, useState} from 'react'
import { useForm } from "react-hook-form";

const Content = () => {

    const [text, setText] = useState('')

    useEffect(()=>{
        async function getData() {
  const res = await fetch("/api/google", {
    method: 'POST',
    headers:{
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({data: "umadnoticias"})
  });
}
getData();
    }, [])


     const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = async (data) => {
    console.log(data)
 const response = await fetch("/api/google", {
    method: 'POST',
    headers:{
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data),
  })
  const newData = await response.json();
  console.log(newData.message);
}




  return (
        <div className="content contact-content h-full w-full">
          <div className='w-full overflow-x-scroll h-full'>
<iframe src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FMexico_City&showPrint=0&showTitle=0&showTabs=0&showCalendars=0&src=cG9lbWFuaWE5NDFAZ21haWwuY29t&color=%239e69af" className='w-full min-w-xl h-[80vw]'></iframe>
          </div>

          {/* Formulario */}
          <div className="contact-form w-full" style={{ backgroundColor: "var(--graduation-3)" }}>
            <h4
              style={{
                color: "var(--white-5)",
                margin: "2rem auto",
                textAlign: "center",
                width: "90%",
              }}
            >
              Agenda tu Consulta en Línea desde mi Página
            </h4>

            <form id="appointment_form" onSubmit={handleSubmit(onSubmit)}>
              <label htmlFor="service">Elije tu servicio</label>
              <select id="service" name="service" {...register("service")}>
                <option value="Primera Consulta - EN LÍNEA">Primera Consulta - EN LÍNEA</option>
                <option value="Consulta de Seguimiento - EN LÍNEA">Consulta de Seguimiento - EN LÍNEA</option>
                <option value="Primera Consulta - PRESENCIAL">Primera Consulta - PRESENCIAL</option>
                <option value="Consulta de Seguimiento - PRESENCIAL">Consulta de Seguimiento - PRESENCIAL</option>
              </select>

              <input type="date" id="date" name="date" {...register("date")}/>
              <label htmlFor="hour">Hora</label>
              <select id="hour" name="hour" {...register("hour")}>
                {[
                  "11:00 AM",
                  "12:00 PM",
                  "01:00 PM",
                  "02:00 PM",
                  "03:00 PM",
                  "04:00 PM",
                  "05:00 PM",
                  "06:00 PM",
                  "07:00 PM",
                ].map((h, i) => (
                  <option key={i} value={`${i + 11}:00:00`}>
                    {h}
                  </option>
                ))}
              </select>

              <input type="text" placeholder="Nombre" maxLength={30} name="name" id="name" {...register("name", { required: true })} />
              <input type="email" placeholder="Correo" maxLength={40} name="email" id="email" {...register("email", { required: true })} />
              <input type="tel" placeholder="Teléfono (Opcional)" maxLength={15} name="number" id="number" {...register("tel", { required: true })}/>
              <textarea placeholder="Comentarios adicionales" maxLength={1000} name="comments" id="comments" {...register("comments", { required: true })}></textarea>

              <input type="submit"name="send"
                value="Pagar con Paypal"
                id="send"
                style={{
                  backgroundColor: "var(--complementary-4)",
                  color: "var(--complementary-2)",
                  maxWidth: "none",
                }}/>
            </form>

          </div>
        </div>
  )
}

export default Content
