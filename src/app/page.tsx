import { curriculum, safetyGuidelines, rewardSystems } from "@/data/curriculum";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-gradient-to-r from-blue-700 to-teal-600 text-white py-16 px-6 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight">{curriculum.title}</h1>
        <p className="mt-4 text-2xl font-medium">{curriculum.tagline}</p>
        <p className="mt-2 text-lg opacity-90">Building skills. Growing confidence. Promoting lifelong health.</p>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow p-6 text-center border-t-4 border-orange-500">
            <p className="text-4xl font-bold text-orange-500">{curriculum.minutesPerWeek}</p>
            <p className="mt-2 font-semibold">Minutes per Week</p>
            <p className="text-sm text-slate-600">Recommended by SHAPE America</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 text-center border-t-4 border-blue-500">
            <p className="text-2xl font-bold text-blue-600">SHAPE America</p>
            <p className="mt-2 font-semibold">National Standards</p>
            <p className="text-sm text-slate-600">Aligned curriculum</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 text-center border-t-4 border-teal-500">
            <p className="text-2xl font-bold text-teal-600">Inclusive</p>
            <p className="mt-2 font-semibold">Every child. Every effort.</p>
            <p className="text-sm text-slate-600">Supportive for all abilities</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-orange-500 text-white p-6">
              <h2 className="text-3xl font-bold">{curriculum.k2.title}</h2>
              <p className="opacity-90">{curriculum.k2.subtitle}</p>
            </div>
            <div className="p-6 space-y-6">
              {curriculum.k2.units.map((unit) => (
                <div key={unit.name}>
                  <h3 className="text-xl font-semibold text-orange-600">{unit.name}</h3>
                  <p className="text-sm text-slate-600 mb-2">{unit.description}</p>
                  <ul className="list-disc list-inside text-sm space-y-1">
                    {unit.activities.map((act) => (
                      <li key={act}>{act}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-teal-600 text-white p-6">
              <h2 className="text-3xl font-bold">{curriculum.grades35.title}</h2>
              <p className="opacity-90">{curriculum.grades35.subtitle}</p>
            </div>
            <div className="p-6 space-y-6">
              {curriculum.grades35.units.map((unit) => (
                <div key={unit.name}>
                  <h3 className="text-xl font-semibold text-teal-700">{unit.name}</h3>
                  <p className="text-sm text-slate-600 mb-2">{unit.description}</p>
                  <ul className="list-disc list-inside text-sm space-y-1">
                    {unit.activities.map((act) => (
                      <li key={act}>{act}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Safety Guidelines</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safetyGuidelines.map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow">
                <h3 className="font-bold text-lg text-teal-700 mb-2">{item.title}</h3>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Classroom Reward Systems</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewardSystems.map((item) => (
              <div key={item.name} className="bg-gradient-to-br from-orange-50 to-teal-50 rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-lg text-orange-600 mb-2">{item.name}</h3>
                <p className="text-sm text-slate-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-800 text-white text-center py-8">
        <p className="text-lg font-medium">Quality physical education today builds healthy, confident, active kids for life.</p>
        <p className="mt-2 text-sm opacity-75">{curriculum.standards} • {curriculum.focus}</p>
      </footer>
    </main>
  );
}
