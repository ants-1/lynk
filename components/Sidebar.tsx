import Link from "next/link"
import { FC } from "react"
import { LinkIcon } from "./LinkIcon"
import { MessageCircleMore, Search, User, LogOut, } from "lucide-react"

interface SidebarLinkProps {
  name: string,
  href: string,
  icon: FC
}

const SidebarLink = ({ name, href, icon }: SidebarLinkProps) => {
  return (
    <Link
      href={href}
      className="flex flex-col items-center justify-center gap-1 p-0.5 w-16 h-16 rounded-lg hover:bg-orange-100 duration-300"
    >
      <LinkIcon icon={icon} className="text-orange-600" />
      <p className="text-sm text-orange-600">{name}</p>
    </Link>
  )
}

export default function Sidebar() {
  const id = 1;

  const links = [
    { name: "Chat", href: "/chat", icon: MessageCircleMore },
    { name: "Search", href: "/search", icon: Search },
    { name: "Profile", href: `/profile/${id}`, icon: User },
  ];

  return (
    <nav className="flex flex-col items-center w-20 min-h-screen h-full bg-white py-5 px-2 sticky left-0 shadow-md">
      {links.map((link) => (
        <SidebarLink key={link.name} name={link.name} href={link.href} icon={link.icon} />
      ))}
      <div className="flex flex-col items-center justify-center gap-1 p-0.5 w-16 h-16 rounded-lg hover:bg-orange-100 hover:cursor-pointer duration-300">
        <LogOut className="text-orange-600" />
        <p className="text-sm text-orange-600">Logout</p>
      </div>
    </nav>
  )
}