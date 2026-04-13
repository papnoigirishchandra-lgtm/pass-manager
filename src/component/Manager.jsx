import React, { useEffect } from 'react'
import { useRef, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const Manager = () => {
    const ref = useRef()
    const passref = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])
    useEffect(() => {
        const passwords = localStorage.getItem("password")
        if (passwords) {
            setpasswordArray(JSON.parse(passwords))
        }

    }, [])




    const showPassword = () => {
        if (ref.current.src.endsWith("/eyecross.png")) {
            ref.current.src = "/eye.png";
            passref.current.type = "password"
        } else {
            ref.current.src = "/eyecross.png";
            passref.current.type = "text"

        }
    }
    const savePassword = () => {
        if (form.site.length > 4 &&
            form.username.length > 4 &&
            form.password.length > 4) {
            setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            localStorage.setItem("password", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            console.log([...passwordArray, form])
            setform({ site: "", username: "", password: "" })
        }
        else {
            alert("your site , username or password must have more then 4 elements ")
        }
    }

    const deletePassword = (id) => {
        let c = confirm("Do you realiy want to delete this password")
        if (c) {
            setpasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("password", JSON.stringify(passwordArray.filter(item => item.id !== id)))
        }
    }
    const editPassword = (id) => {
        setform(passwordArray.filter(item => item.id === id)[0])
        setpasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }







    return (
        <>
            <div>

            </div>
            <div className=" mx-auto max-w-4xl min-h-[405.5px]  ">
                <h1 className='text-4xl font-semibold text-center'>
                    <span className='text-green-500'>&lt;</span>
                    Pass<span className='text-green-500'>OP/&gt;</span>
                </h1>
                <p className='text-green-900 text-lg text-center font-semibold'>Your Own Password Manager</p>
                <div className="flex gap-5 flex-col p-4 text-black items-center ">
                    <input value={form.site} onChange={handlechange} placeholder='Enter website URL' className='rounded-xl border border-green-500 p-0.5 w-[600px] text-center max-[620px]:w-[370px]' type="text" name="site" id="3" />
                    <div className="flex flex-row max-[620px]:flex-col gap-3 justify-center ">
                        <input value={form.username} onChange={handlechange} placeholder='Enter Username' className='rounded-xl  border border-green-500 p-0.5  max-[620px]:w-[350px]  text-center' type="text" name="username" id="f" />
                        <div className="relative">
                            <input ref={passref} value={form.password} onChange={handlechange} placeholder='Enter Password' className='rounded-xl max-[620px]:w-[350px] text-[17px]  border border-green-500 p-0.5  text-center' type="password" name="password" id="g" />
                            <span onClick={showPassword} className='absolute right-2 top-1 cursor-pointer '>
                                <img ref={ref} className='w-5 cursor-pointer' src="/eye.png" alt="" />
                            </span>
                        </div>
                    </div>

                    <button onClick={savePassword} className='flex justify-center items-center gap-2 bg-green-400 rounded-full px-5  w-fit hover:bg-green-300  border-green-950 border'>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover"
                        >
                        </lord-icon>Add Pass</button>
                </div>
                <div className="passwords">
                    <h1 className='font-bold text-2xl max-[620px]:text-xl max-[620px]:px-8 py-4 text-green-500 underline'>Your Passwords</h1>
                    {passwordArray.length === 0 && <div className='text-center text-2xl '>No password to show...</div>}
                    {passwordArray.length !== 0 &&
                        <table className="table-auto w-full overflow-hidden rounded-md">
                            <thead className='py-1  bg-purple-300 text-purple-950  '>
                                <tr>
                                    <th className='py-2'>Site</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-purple-100 '>
                                {passwordArray.map((item, index) => {
                                    return <tr key={index}>
                                        <td className='py-1 text-center w-32'>
                                            <a href={item.site} target='_blank' rel="noopener noreferrer">{item.site}</a>
                                        </td>
                                        <td className='py-1 text-center w-32'>{item.username}</td>
                                        <td className='py-1 text-center w-32'>{item.password}</td>
                                        <td className='py-1 text-center w-32'>
                                            <span onClick={() => { deletePassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/xyfswyxf.json"
                                                    trigger="hover"
                                                    className="h-5">
                                                </lord-icon>
                                            </span>
                                            <span onClick={() => { editPassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/gwlusjdu.json"
                                                    trigger="hover"
                                                    className="h-5">
                                                </lord-icon>
                                            </span>
                                        </td>
                                    </tr>
                                })}
                            </tbody>
                        </table>}
                </div>
            </div>
        </>
    )

}

export default Manager
