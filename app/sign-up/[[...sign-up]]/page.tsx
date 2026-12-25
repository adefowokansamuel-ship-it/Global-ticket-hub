import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <main style={{
      minHeight: "80vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "30px"
    }}>
      <SignUp />
    </main>
  );
}
