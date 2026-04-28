import React from 'react'
import { GoogleAuthProvider, signInWithPopup, getAuth } from 'firebase/auth'
import { app } from '../firebase'
import { useNavigate } from 'react-router-dom'

const OAuth = () => {
    const navigate = useNavigate()
    const auth = getAuth(app)
    const handleGoogleClick = async () => {
        const provider = new GoogleAuthProvider()
        provider.setCustomParameters({prompt: "select_account"})
        try{
            const resultsFromGoogle = await signInWithPopup(auth, provider)
            const res = await fetch("http://localhost:9000/api/auth/google", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: resultsFromGoogle.user.displayName,
                    email: resultsFromGoogle.user.email,
                    googlePhotoUrl: resultsFromGoogle.user.photoURL,
                }),
            } )
            const data = await res.json()
            if (data.success === false) {
                console.log('error saving user datas')
            }
            if (res.ok) {
                navigate('/')
            }
        } catch(error){
            // console.log(error)
        }
    }
    return (
        <button
            type="button"
            className="w-full bg-red-600 text-white py-2 rounded-full hover:bg-red-700 transition"
            onClick={handleGoogleClick}
            >Sign in With Google
        </button>
    )
}

export default OAuth
