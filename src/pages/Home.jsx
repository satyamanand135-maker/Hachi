import HomeHeroText from "../components/home/HomeHeroText"
import HomeBottomText from "../components/home/HomeBottomText"
import Video from "../components/home/Video"

const Home = () => {
  return (
    <main className="relative h-screen h-dvh w-full overflow-hidden bg-black font-[font1] text-white">
      <Video />
      <div className="absolute inset-0 bg-black/45" />

      <section className="relative z-10 flex h-screen h-dvh w-full flex-col">
        <HomeHeroText />
        <HomeBottomText />
      </section>
    </main>
  )
}

export default Home
