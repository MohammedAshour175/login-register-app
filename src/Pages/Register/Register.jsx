import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import * as Zod from 'zod'
const schema = Zod.object({
    name: Zod.string().nonempty('name is required').min(3, "min char is 3").max(20, "max char is 20"),
    email: Zod.string().nonempty('email is required').regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    password: Zod.string().nonempty('password is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'Password must contin Minimum eight characters, at least one uppercase letter, one lowercase letter, one number and one special character'),
    rePassword: Zod.string().nonempty('Repassword is required'),
    gender: Zod.string().regex(/^(male|female)$/, "gender invalid"),
    dateOfBirth: Zod.coerce.date().refine((val) => {
        let newDate = new Date().getFullYear()
        let dateOfBirth = val.getFullYear()
        return (newDate - dateOfBirth) >= 19
    }, "date Of birth invaild")

}).refine((data) =>
    data.password == data.rePassword, {
    message: "Password not match",
    path: ["rePassword"],
})
export default function Register() {
    let navg = useNavigate()
    let { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    })
    async function getData(x) {
        console.log(errors);
        console.log(x);
        let response = await axios.post("https://linked-posts.routemisr.com/users/signup", x).catch((err) => {
            toast.error(err.response.data.error);
            console.log(err);
        })
        console.log(response);
        if (response?.data?.message == "success") {
            toast.success("Account created")
            navg('/login')
        }
    }
    return (
        <div>
            <h1 className='text-center text-4xl font-bold '>Register</h1>
            <form onSubmit={handleSubmit(getData)} className="max-w-sm mx-auto">
                <div className="mb-5">
                    <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 ">Your Name</label>
                    <input type="text"{...register("name", { required: true })} id="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Mohamed Khaled" />
                    {errors.name && <p className='text-red-700'>{errors.name.message}</p>}
                </div>
                <div className="mb-5">
                    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 ">Your email</label>
                    <input type="email" {...register("email")} id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com" />
                    {errors.email && <p className='text-red-600'>{errors.email.message}</p>}
                </div>
                <div className="mb-5">
                    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 ">Your password</label>
                    <input type="password" {...register("password")} id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    {errors.password && <p className='text-red-600'>{errors.password.message}</p>}
                </div>
                <div className="mb-5">
                    <label htmlFor="rePassword" className="block mb-2 text-sm font-medium text-gray-900 ">Confirm password</label>
                    <input type="password"{...register("rePassword")} id="rePassword" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    {errors.rePassword && <p className='text-red-600'>{errors.rePassword.message}</p>}
                </div>
                <label htmlFor="gender" class="block mb-2 text-sm font-medium text-gray-900">Select an option</label>
                <select id="gender" {...register("gender")} class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>
                {errors.gender && <p className='text-red-600'>{errors.gender.message}</p>}
                <br></br>
                <div className="mb-5">
                    <label htmlFor="dateOfBirth" className="block mb-2 text-sm font-medium text-gray-900 ">Enter dateOfBirth</label>
                    <input type="date" {...register("dateOfBirth")} id="dateOfBirth" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    {errors.dateOfBirth && <p className='text-red-600'>{errors.dateOfBirth.message}</p>}
                </div>
                <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Register</button>
            </form>
        </div>
    )
}
