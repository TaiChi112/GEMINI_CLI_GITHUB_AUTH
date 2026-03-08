import { signIn, signOut } from "@/auth"

export function SignIn({
  provider,
  ...props
}: { provider?: string } & React.ComponentPropsWithRef<"button">) {
  return (
    <form
      action={async () => {
        "use server"
        await signIn(provider)
      }}
    >
      <button {...props}>Sign In</button>
    </form>
  )
}

export function SignOut(props: React.ComponentPropsWithRef<"button">) {
  return (
    <form
      action={async () => {
        "use server"
        await signOut()
      }}
    >
      <button {...props} style={{ background: "#ff4444", color: "white", padding: "8px 16px", borderRadius: "4px", border: "none" }}>
        Sign Out
      </button>
    </form>
  )
}
