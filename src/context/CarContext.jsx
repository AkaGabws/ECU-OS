import { createContext, useEffect, useState } from "react"

export const CarContext = createContext()

export function CarProvider({ children }) {

  const [car, setCar] = useState({
    speed: 0,
    rpm: 900,
    gear: "N",
    fuel: 78,
    temperature: 84,
    battery: 13.8
  })

  useEffect(() => {

    const timer = setInterval(() => {

      setCar(prev => ({

        ...prev,

        speed: Math.floor(Math.random() * 180),

        rpm: Math.floor(
          900 + Math.random() * 6500
        ),

        gear: Math.floor(
          1 + Math.random() * 5
        ),

        temperature: Math.floor(
          80 + Math.random() * 20
        ),

        battery: (
          12 + Math.random() * 2
        ).toFixed(1)

      }))

    }, 1000)

    return () => clearInterval(timer)

  }, [])

  return (
    <CarContext.Provider value={car}>
      {children}
    </CarContext.Provider>
  )
}