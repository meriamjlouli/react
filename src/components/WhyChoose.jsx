
function WhyChoose() {
  const features = [
    {
      icon: "🚀",
      title: "Practical Learning",
      description:
        "Build real projects from basics to advanced levels.",
    },
    {
      icon: "👥",
      title: "Personalized Support",
      description:
        "Get 1:1 coaching or join our group sessions.",
    },
    {
      icon: "📈",
      title: "Career Ready",
      description:
        "Gain the skills you need to succeed in tech.",
    },
  ];

  return (
    <section className="w-[95%] mx-auto py-16 px-8 bg-white">

      {/* Section Heading */}
      <div className="text-center mb-12">

        <div className="w-16 h-1 bg-violet-700 mx-auto mb-4 rounded-full"></div>

        <h2 className="text-3xl font-bold text-slate-900">
          Why Choose <span className="text-violet-700">IEJ Coach?</span>
        </h2>

        <p className="text-gray-500 mt-3 text-lg">
          A modern approach to programming education
        </p>

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300 text-center border border-gray-100"
          >

            {/* Icon */}
            <div className="w-20 h-20 mx-auto mb-5 bg-violet-50 rounded-full flex items-center justify-center text-4xl">
              {feature.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              {feature.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {feature.description}
            </p>

            {/* Bottom Decoration */}
            <div className="w-12 h-1 bg-violet-400 mx-auto mt-5 rounded-full"></div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default WhyChoose;
