'use client'

import { useEffect, useState } from "react"

export default function SignIn() {
  const [posts,setPosts] = useState('')
  useEffect(() => {
    async function fetchPosts() {
      const response = await fetch('http://localhost:3000/api/auth/csrf')
      const {csrfToken} = await response.json()
      setPosts(csrfToken)
    }
    fetchPosts()
  }, [])

  return (
    <form method="post" action="/api/auth/callback/credentials">
      <input type="hidden" name="csrfToken" value={posts} />
      <label>
        Username
        <input name="username" type="text" />
      </label>
      <label>
        Password
        <input name="password" type="password" />
      </label>
      <button type="submit">Sign in</button>
    </form>
  )
}