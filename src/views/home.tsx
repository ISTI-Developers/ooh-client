import Banner from "@/layout/home/banner"
import Hero from "@/layout/home/hero"

function Home() {
  return (
    <main className="bg-muted">
      <div className="container mx-auto transition-all">
        <Hero />
        <Banner />
      </div>
    </main>
  )
}

export default Home