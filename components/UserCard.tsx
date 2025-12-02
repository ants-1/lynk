import Image from "next/image"
import AnimatedLink from "./AnimatedLink"

export default function UserCard({ user }: any) {
  return (
    <div className="flex items-center gap-4 rounded-xl p-8 bg-white shadow-md">
      <Image
        src={user.avatar_url}
        alt={user.username}
        width={50}
        height={50}
        className="rounded-full"
      />

      <div className="flex justify-between items-center w-full">
        <h2 className="font-semibold">{user.username}</h2>
        <AnimatedLink
          href="/chat"
          className="flex items-center justify-center gap-2 text-white border bg-orange-600 border-orange-600 rounded-full py-2 px-6 hover:bg-orange-500 hover:border-orange-500 duration-300 hover:cursor-pointer"
        >
          Chat
        </AnimatedLink>
      </div>
    </div>
  )
}