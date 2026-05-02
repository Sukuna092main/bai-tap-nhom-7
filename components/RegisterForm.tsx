'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema, FormData } from "../lib/schema";
import { registerUser } from "../lib/action";
import { useState } from "react";

export default function RegisterForm() {
    const [serverMessage, setServerMessage] = useState<{
    success: boolean;
    message: string;
    } | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
        mode: 'onSubmit',
    });

    const onSubmit = async (data: FormData) => {
        const res = await registerUser(data);
        setServerMessage(res);
        if (res.success) {
            reset();
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 max-w-md mx-auto p-6 bg-white rounded-xl shadow-md border border-gray-200">
            <h1 className="text-2xl font-bold text-gray-800">Register</h1>
            <div>
                <input {...register("name")} 
                placeholder="Full Name:"
                className="border p-2 w-full rounded text-gray-500"/>
                {errors.name && (<p className="text-red-900 text-sm mt-1">
                    {errors.name.message}
                </p>)}
            </div>
            <div>
                <input {...register("email")} 
                placeholder="Email:"
                className="border p-2 w-full rounded text-gray-500"/>
                {errors.email && (<p className="text-red-900 text-sm mt-1">
                    {errors.email.message}
                </p>)}
            </div>
            <div>
                <input {...register("password")} 
                placeholder="Password:"
                className="border p-2 w-full rounded text-gray-500"
                type="password"/>
                {errors.password && (<p className="text-red-900 text-sm mt-1">
                    {errors.password.message}
                </p>)}
            </div>
            <div>
                <input {...register("confirmPassword")} 
                placeholder="Confirm Password:"
                className="border p-2 w-full rounded text-gray-500"
                type="password"/>
                {errors.confirmPassword && (<p className="text-red-900 text-sm mt-1">
                    {errors.confirmPassword.message}
                </p>)}
            </div>
            <button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
                {isSubmitting ? "Registering..." : "Register"}
            </button>
            {serverMessage && (
                <p className={`mt-4 ${serverMessage.success ? 'text-green-600' : 'text-red-600'}`}>
                    {serverMessage.message}
                </p>
            )}
        </form>
    );
}