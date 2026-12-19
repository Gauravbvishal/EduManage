"use client"
import Link from 'next/link';
import Register from '@/app/Register/page'
function Homepage() {
    return (
        <div className='flex justify-between p-4'>
            <div className='text-2xl'>
                SchoolBook
            </div>
            <div>
                <ul className='flex gap-6 text-xl'>
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                    <li>
                        <Link href="/about">About</Link>
                    </li>
                    <li>
                        <Link href='/Register'>Register</Link>
                    </li>
                    <li>
                        <Link href="/login">Login</Link>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Homepage