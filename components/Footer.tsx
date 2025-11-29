export default function Footer() {
  return (
    <footer className="bg-white py-8 mt-20 px-6 sm:px-10 lg:px-20 shadow-t">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="font-bold text-lg text-orange-500">Lynk</p>
        <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Lynk. All rights reserved.</p>
      </div>
    </footer>
  )
}
