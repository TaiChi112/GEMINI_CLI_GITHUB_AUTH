import { auth } from "@/auth"
import { SignIn, SignOut } from "@/components/auth-components"
import styles from "./page.module.css"

export default async function Home() {
  const session = await auth()

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Auth.js with Next.js</h1>
        <div className={styles.intro}>
          {session ? (
            <div>
              <p>Welcome, <strong>{session.user?.name}</strong>!</p>
              <p>Email: {session.user?.email}</p>
              <div style={{ marginTop: "20px" }}>
                <SignOut />
              </div>
            </div>
          ) : (
            <div>
              <p>You are not signed in.</p>
              <div style={{ marginTop: "20px" }}>
                <SignIn provider="github" />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
