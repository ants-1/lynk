export default function Testimonials() {
  const testimonials = [
    {
      name: "Alice Johnson",
      role: "Product Manager",
      message:
        "This chat app makes connecting with my team effortless. Real-time messaging is fast and reliable!",
    },
    {
      name: "Lee Smith",
      role: "Designer",
      message:
        "I love the simplicity and clean interface. Group chats make collaboration so easy.",
    },
    {
      name: "John Doe",
      role: "Developer",
      message:
        "One-to-one chats are smooth, and the online status feature keeps me updated at all times.",
    },
  ]

  return (
    <div className="py-20 px-6 sm:px-10 lg:px-20">
      <h2 className="text-3xl font-bold text-center mb-12">What Our Users Say</h2>

      <div className="max-w-4xl mx-auto grid gap-8 sm:grid-cols-3">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-white p-6 rounded-xl shadow-md flex flex-col gap-4"
          >
            <p className="text-gray-700 text-sm">{t.message}</p>
            <div className="mt-auto">
              <p className="font-semibold">{t.name}</p>
              <p className="text-gray-500 text-sm">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
