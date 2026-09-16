import TiarisLink from './TiarisLink'

export default function Products() {
  const features = [
    {
      icon: '💬',
      title: 'Just ask',
      description: 'Tell it where, when and how you like to fly, in plain English. No forms, no filter walls.'
    },
    {
      icon: '🔎',
      title: 'It does the searching',
      description: 'Tiaris searches, filters and ranks domestic and international flights for you.'
    },
    {
      icon: '🧭',
      title: 'It tells you what to book, and why',
      description: 'Tiaris recommends a flight and explains the trade-offs, like a cheaper fare against a longer layover.'
    }
  ]

  return (
    <section
      id="products"
      className="py-20 px-4 sm:px-6 lg:px-8"
      style={{
        background: 'linear-gradient(180deg, #ffffff 0%, #f5f3ff 40%, #eef2ff 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white border border-blue-200 rounded-full text-sm font-semibold text-blue-600 mb-6 shadow-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            Live in the United States &amp; India
          </div>

          <h2 className="text-4xl font-black text-gray-900 mb-4">Meet Tiaris</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Flight search hasn&apos;t changed in a decade. You get a wall of filters, tabs and sort menus, then 200 results and no help deciding which one to book. We built Tiaris to fix that.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-gray-200 rounded-xl p-8 text-center hover:shadow-xl hover:-translate-y-2 hover:border-blue-600 transition-all"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center text-4xl mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <TiarisLink
            placement="products"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            Try Tiaris
          </TiarisLink>
          <a
            href="https://www.instagram.com/tiaris.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 hover:-translate-y-0.5 transition-all"
          >
            Follow @tiaris.ai
          </a>
        </div>

        <p className="text-center text-gray-600 mt-8">
          Planning a trip with it? We&apos;d love your feedback.
        </p>
      </div>
    </section>
  )
}
