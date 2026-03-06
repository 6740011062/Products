import Image from "next/image"

const AboutPage = () => {
  return (
    <div>
        <h1>AboutPage</h1>
        <Image src = "https://images.unsplash.com/photo-1561948955-570b270e7c36?q=80&w=601&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Profilepic" width={601} height={400}></Image>
    </div>
  )
}
export default AboutPage