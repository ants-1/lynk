import SignUpForm from "@/components/SignUpForm";
import { MessageCircleMore } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10 bg-white">
        <div className="w-full max-w-md bg-white">
          <h2 className="text-3xl font-bold mb-10 text-center">Sign Up</h2>
          <SignUpForm />
          <p className="text-sm text-gray-500 mt-4 text-center">
            Already have an account?{" "}
            <a href="/login" className="text-orange-600 hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
      <div className="hidden md:flex w-1/2 items-center justify-center">
        <div className="text-center p-10">
          <div className="flex items-center justify-center">
            <h1 className="text-5xl font-bold mb-4">
              <span className="text-orange-500">L</span>
              <span className="text-orange-400">y</span>
              <span className="text-orange-300">nk</span>
            </h1>
            <MessageCircleMore className="w-12 h-12 text-orange-300 ml-5 mb-4" />
          </div>
          <p className="text-lg">
            Connect instantly. Chat in real time with anyone, anywhere.
          </p>
        </div>
      </div>
    </div>
  )
}