
import { FaRegBell } from "react-icons/fa";
import { SlOptions } from "react-icons/sl";
import { BiMoviePlay } from "react-icons/bi";
import { LuContactRound } from "react-icons/lu";



function App() {

  let instagramPage = {
    id: 8909091119900,
    username: "heartless_king",
    firstName: "N.T Rama Rao",
    lastName: "Jr.",
    nickName: "Tarak",
    age: 20,
    dob: "28 July 2004",
    gender: "male",
    following: 256,
    followers: 400,
    noOfPosts: 5,
    bio: "Don't fire the fire...😈😈😈 🔥🔥🔥",
    highlights: "",
    mood: "https://audio.com",
    todayInstants: "https://cdn-fjhmp.nitrocdn.com/gvFsCvsaqnSxlgkfVkKnXrilkLsmRsgP/assets/images/optimized/rev-449b009/www.audiolink.co.uk/wp-content/uploads/2018/07/solutions-warehouse.jpg",
    address: {
      doorNo: "1-1-28",
      streetName: "TK Layout",
      city: "Tirupati",
      state: "Andhra Pradesh",
      country: "India"
    },
  };

  return (
    <>

      <div className="max-w-[1400px] mx-auto mt-8 space-y-12">

        <div className="flex flex-row justify-between items-center ">
          <div>
            <p>く</p>
          </div>
          <div>
            <h4>{instagramPage.username}</h4>
          </div>
          <div className="flex flex-row items-center gap-5">
            <FaRegBell className="w-5 h-5" />

            <p>•••</p>
          </div>
        </div>

        <div className="flex flex-row justify-between items-center">
          <div className="w-1/2">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmKGMuz0KUB1H-oQIo3waXcTDjr7sYwTtftiU3yJBS_LtdVOJypUVp0nln&s=10"
              alt="" className="rounded-full h-20 w-20" />
          </div>

          <div
            className="w-1/2 flex flex-row justify-between items-center gap-5">
            <div>
              <p>{instagramPage.noOfPosts}</p>
              <p>Posts</p>
            </div>

            <div>
              <p>{instagramPage.followers}</p>
              <p>Followers</p>
            </div>

            <div>
              <p>{instagramPage.following}</p>
              <p>Following</p>
            </div>

          </div>

        </div>


        <div>

          <div>
            <h4>{instagramPage.firstName} {instagramPage.lastName}</h4>
            <p className="text-gray-600">{instagramPage.bio}</p>
            <p className="underline text-blue-500">{instagramPage.mood}</p>
          </div>
        </div>

      </div>

    </>

  )
}

export default App