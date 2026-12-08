import HomeHeader from "@/components/home/home-header"
import SearchBar from "@/components/ui/search-bar"
import TopRated from "@/components/home/top-rated"
import ScentFamily from "@/components/home/scent-family"
import Cta from "@/components/home/cta"

const HomePage = () => {
  return (
      <div className="container space-y-32 my-32">
          <div className="space-y-20">
              <HomeHeader />

              <SearchBar searchButton={ true } />
          </div>

          <TopRated/>

          <ScentFamily />

          <Cta />
      </div>
  )
}

export default HomePage