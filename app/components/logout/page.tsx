"use client"
import { useRouter } from "next/navigation"

const Logout = () => {
    const router = useRouter();

    const handleLogout = async () =>{
        await fetch("/api/logout",{
            method:"POST"
        });
        router.push('/login')
    }


  return (
    <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
  )
}

export default Logout
