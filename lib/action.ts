'use server';

import { formSchema } from "./schema";

export async function registerUser(data: unknown) {
    const result = formSchema.safeParse(data);
    if (!result.success) {
        return {
            success: false,
            message: 'Data validation failed' + result.error.issues[0].message
        };
    }
    console.log('Clean data:', result.data);
    // Here you would typically call your database or API to create the user

    return {
        success: true,
        message: 'User registered successfully, welcome ' + result.data.name + '!'
    }
}