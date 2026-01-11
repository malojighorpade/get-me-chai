import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <div className="flex justify-center flex-col text-center items-center h-[44vh] max-h-full">
        <div className="font-bold text-3xl gap-4 flex items-center">
          Buy a new chai
          <span>
            <img className="h-12" src="/tea.png" alt="logo" />
          </span>
        </div>
        <p className="mt-2">
          A crowding platform for creators. Get funded by your fans and followers.
          Start now!
        </p>
        <div className="flex justify-center items-center gap-4 mt-4">
          <button
            type="button"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
          >
            Start Here
          </button>
          <button
            type="button"
            className="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
          >
            Read More
          </button>
        </div>
      </div>

      <div className="h-1 opacity-10 bg-white my-6" />

      {/* First Section */}
      <div className="text-center mb-4">
        <h1 className="text-xl font-semibold">Your Fans can buy a Chai</h1>
      </div>
      <div className="flex justify-around mx-auto items-center flex-wrap gap-6 px-4">
        <div className="flex flex-col items-center gap-2">
          <img className="h-32 rounded-full bg-amber-100" src="/computer.png" alt="computer" />
          <p className="font-bold text-lg">Fund Yourself</p>
          <p className="font-bold text-lg text-center">Your fans are available for you to help</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <img className="h-32 rounded-full bg-amber-100" src="/rupee.gif" alt="money" />
          <p className="font-bold text-lg">Fund Yourself</p>
          <p className="font-bold text-lg text-center">Your fans are available for you to help</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <img className="h-32 rounded-full bg-amber-100" src="/growth.gif" alt="growth" />
          <p className="font-bold text-lg">Fans want to help</p>
          <p className="font-bold text-lg text-center">Your fans are available for you to help</p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-1 opacity-10 bg-white my-6" />

      {/* Second Section */}
      <div className="text-center mb-4 flex flex-col items-center">
      <iframe width="560" height="315" src="https://www.youtube.com/embed/zfhOjOgTVrw?si=pKL6zAL-gO8jIX7e" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>

    </div>
  );
}
