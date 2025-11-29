import Link from "next/link"
import { ArrowRightCircleIcon } from "lucide-react";
import AnimatedLink from "./AnimatedLink";

interface NavLinkProps {
  name: string;
  href: string;
}

const NavLink = ({ name, href }: NavLinkProps) => {
  return (
    <Link
      href={href}
      className="relative group h-7"
    >
      <p className="text-sm sm:text-base">{name}</p>
      <span
        className="
          absolute left-0 bottom-0 
          h-[3px] w-0 
          bg-orange-600 
          transition-all duration-300 
          group-hover:w-full
        "
      />
    </Link>
  )
}

export default function Navbar() {
  const links = [
    { name: "Home", href: "/" },
    { name: "Features", href: "" },
  ];

  return (
    <nav className="flex items-center justify-between h-16 px-6 sm:px-10 lg:px-20 backdrop-blur-md sticky top-0 z-50">
      <p className="text-orange-600 font-bold text-xl">Lynk</p>
      <div className="flex items-baseline gap-5 sm:gap-8">
        {links.map((link) => (
          <NavLink key={link.name} name={link.name} href={link.href} />
        ))}
        <AnimatedLink
          href="/login"
          className="flex items-center justify-center gap-2 text-white border bg-orange-600 border-orange-600 rounded-full py-2 px-6 text-sm hover:bg-orange-500 hover:border-orange-500 duration-300"
        >
          Login
          <ArrowRightCircleIcon className="w-5 h-5" />
        </AnimatedLink>
      </div>
    </nav>
  )
}