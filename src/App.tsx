import Hero from './components/layout/Hero'

function App() {
  return (
    <main className="font-arabic selection:bg-syrian-orange/30 selection:text-syrian-orange">
      <Hero />
      {/* Other sections will go here */}
      <section className="py-20 bg-syrian-cream min-h-screen">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-6xl text-center mb-16 text-syrian-dark font-bold">
            قصتنا
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg text-syrian-dark/80 leading-relaxed">
              <p>
                في قلب القاهرة، ولد "البيت السوري" ليكون جسراً ينقلكم إلى شوارع دمشق العريقة وأسواقها التي تفوح بعبق التاريخ. نحن لا نقدم مجرد طعام، بل نقدم تجربة ثقافية متكاملة.
              </p>
              <p>
                كل طبق يحمل حكاية، وكل نكهة هي ثمرة سنوات من الخبرة والشغف بالطهي السوري الأصيل، مقدمة لكم في إطار من الفخامة التي تليق بضيوفنا.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-syrian-gold/10 rounded-2xl overflow-hidden border border-syrian-gold/20 shadow-2xl">
                {/* Image placeholder */}
                <div className="w-full h-full bg-gradient-to-br from-syrian-gold/20 to-syrian-orange/20 flex items-center justify-center">
                  <span className="text-syrian-gold text-xl italic font-arabic">صورة تعبر عن عراقة المطبخ السوري</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-syrian-orange rounded-2xl -z-10 opacity-20 rotate-12" />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
