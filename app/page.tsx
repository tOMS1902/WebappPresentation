"use client";

import { useState } from "react";
import {
  Globe,
  MapPin,
  Play,
  Mail,
  X,
  Loader2,
  ChevronRight,
  Heart,
} from "lucide-react";

const LANDMARKS = [
  {
    id: 1,
    name: "Mount Everest",
    country: "Nepal",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    story:
      "Standing at 8,849 metres above sea level, Mount Everest is the Earth's highest mountain above sea level. Located in the Mahalangur Himal sub-range of the Himalayas, the China–Nepal border runs across its summit point.\n\nEvery year, thousands of trekkers and climbers attempt to reach its base camp or summit. The mountain is sacred to local Sherpa communities, who have guided expeditions for over a century. Your donation helps fund conservation of these fragile alpine ecosystems and supports the livelihoods of local guides.",
  },
  {
    id: 2,
    name: "Machu Picchu",
    country: "Peru",
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=600&q=80",
    story:
      "Built in the 15th century and later abandoned, Machu Picchu sits 2,430 metres above sea level on a mountain ridge above the Sacred Valley. It is the most familiar icon of Inca civilization.\n\nThe site was brought to international attention in 1911 by American historian Hiram Bingham. Today it draws over a million visitors annually. Your contribution supports archaeological preservation and ensures local Quechua communities continue to benefit from their ancestral heritage.",
  },
  {
    id: 3,
    name: "Great Wall of China",
    country: "China",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&q=80",
    story:
      "Stretching over 21,000 kilometres, the Great Wall was built across centuries by millions of workers under successive Chinese dynasties. Its primary purpose was to protect Chinese states from nomadic invasions from the north.\n\nLarge sections remain unrestored and in danger of erosion. Your donation funds restoration efforts and educational programmes that teach younger generations about one of humanity's greatest construction achievements.",
  },
  {
    id: 4,
    name: "Serengeti Plains",
    country: "Tanzania",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80",
    story:
      "Home to the greatest wildlife migration on Earth, the Serengeti ecosystem covers approximately 30,000 square kilometres. Each year over 1.5 million wildebeest and 250,000 zebra traverse this vast savanna.\n\nPoaching and habitat loss remain critical threats. Your support funds anti-poaching rangers, community conservation projects, and research that keeps this extraordinary ecosystem alive for future generations.",
  },
  {
    id: 5,
    name: "Colosseum",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80",
    story:
      "Completed in 80 AD, the Colosseum is the largest ancient amphitheatre ever built, capable of holding between 50,000 and 80,000 spectators. It hosted gladiatorial contests, animal hunts, and public spectacles for four centuries.\n\nEarthquakes and stone-robbers damaged much of the structure over the millennia. Ongoing restoration work funded partly by donations ensures the Colosseum continues to stand as a monument to Roman engineering genius.",
  },
  {
    id: 6,
    name: "Santorini Caldera",
    country: "Greece",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
    story:
      "Formed by one of the largest volcanic eruptions in recorded history around 1600 BC, Santorini's caldera is a dramatic crescent of cliffs rising 300 metres above the Aegean Sea. The iconic white-washed buildings with blue domes cling to its rim.\n\nRising sea levels and over-tourism threaten the island's fragile environment. Your contribution supports local marine conservation and sustainable tourism initiatives that protect this breathtaking landscape.",
  },
  {
    id: 7,
    name: "Amazon Rainforest",
    country: "Brazil",
    image: "https://images.unsplash.com/photo-1440581572325-0bea30075d9d?w=600&q=80",
    story:
      "The Amazon Rainforest covers over 5.5 million square kilometres and is home to an estimated 10% of all species on Earth. It produces 20% of the world's oxygen and plays a critical role in regulating the global climate.\n\nDeforestation threatens to push the Amazon past a tipping point of irreversible degradation. Your donation directly funds indigenous land rights advocacy, reforestation programmes, and scientific research that is critical to the planet's survival.",
  },
];

type Landmark = (typeof LANDMARKS)[0];

export default function Home() {
  const [selected, setSelected] = useState<Landmark | null>(null);
  const [paying, setPaying] = useState(false);
  const [unlocked, setUnlocked] = useState<Set<number>>(new Set());
  const [toast, setToast] = useState(false);

  function openLandmark(l: Landmark) {
    setSelected(l);
  }

  function closeModal() {
    setSelected(null);
    setPaying(false);
  }

  function handleDonate() {
    if (!selected) return;
    setPaying(true);
    setTimeout(() => {
      setUnlocked((prev) => new Set(prev).add(selected.id));
      setPaying(false);
    }, 2000);
  }

  function handleOrder() {
    setToast(true);
    setTimeout(() => setToast(false), 3500);
  }

  const isUnlocked = selected ? unlocked.has(selected.id) : false;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0d1b2a", color: "#f5f0e8" }}>
      {/* NAV */}
      <nav
        className="sticky top-0 z-40 flex items-center justify-between px-6 py-4"
        style={{ backgroundColor: "#0d1b2acc", backdropFilter: "blur(12px)", borderBottom: "1px solid #c9a84c33" }}
      >
        <div className="flex items-center gap-2">
          <Globe size={24} style={{ color: "#c9a84c" }} />
          <span className="text-xl font-bold tracking-wide" style={{ color: "#c9a84c" }}>
            RemoteTravel.ie
          </span>
        </div>
        <button
          className="flex items-center gap-1 rounded-full px-5 py-2 text-sm font-semibold transition-opacity hover:opacity-80"
          style={{ backgroundColor: "#c9a84c", color: "#0d1b2a" }}
          onClick={() => document.getElementById("landmarks")?.scrollIntoView({ behavior: "smooth" })}
        >
          Explore <ChevronRight size={16} />
        </button>
      </nav>

      {/* HERO */}
      <section
        className="relative flex min-h-[90vh] flex-col items-center justify-center text-center px-4"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, #0d1b2acc, #0d1b2a99), url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <p className="mb-3 text-sm uppercase tracking-widest" style={{ color: "#c9a84c" }}>
          Virtual Travel Experience
        </p>
        <h1 className="mb-6 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
          Experience the World,{" "}
          <span style={{ color: "#c9a84c" }}>Support the Local.</span>
        </h1>
        <p className="mb-10 max-w-xl text-base sm:text-lg opacity-80 px-2">
          Explore iconic landmarks through immersive virtual tours. Every donation goes directly to local conservation and communities.
        </p>
        <button
          className="flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold transition-transform hover:scale-105"
          style={{ backgroundColor: "#c9a84c", color: "#0d1b2a" }}
          onClick={() => document.getElementById("landmarks")?.scrollIntoView({ behavior: "smooth" })}
        >
          <Globe size={18} /> Start Exploring
        </button>
      </section>

      {/* LANDMARKS GRID */}
      <section id="landmarks" className="px-6 py-20 max-w-7xl mx-auto">
        <h2 className="mb-2 text-center text-3xl font-bold">Top 7 Landmarks</h2>
        <p className="mb-12 text-center opacity-60">Choose a destination to begin your virtual journey</p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {LANDMARKS.map((l) => (
            <div
              key={l.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer transition-transform hover:scale-105"
              style={{ backgroundColor: "#1b2d42", border: "1px solid #c9a84c22" }}
              onClick={() => openLandmark(l)}
            >
              <div className="relative h-48 overflow-hidden">
                <img src={l.image} alt={l.name} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                {unlocked.has(l.id) && (
                  <div className="absolute top-2 right-2 rounded-full px-2 py-1 text-xs font-bold" style={{ backgroundColor: "#c9a84c", color: "#0d1b2a" }}>
                    Unlocked
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="mb-1 flex items-center gap-1 text-xs opacity-60">
                  <MapPin size={12} /> {l.country}
                </div>
                <h3 className="mb-3 text-lg font-bold">{l.name}</h3>
                <button
                  className="w-full rounded-full py-2 text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{ backgroundColor: "#c9a84c22", color: "#c9a84c", border: "1px solid #c9a84c55" }}
                >
                  Visit Virtually
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          style={{ backgroundColor: "#0d1b2acc", backdropFilter: "blur(8px)" }}
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div
            className="relative w-full sm:max-w-2xl max-h-[95vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl"
            style={{ backgroundColor: "#1b2d42", border: "1px solid #c9a84c44" }}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 rounded-full p-2 transition-opacity hover:opacity-70"
              style={{ backgroundColor: "#0d1b2a88" }}
            >
              <X size={18} />
            </button>

            {/* Hero image */}
            <div className="relative h-56 overflow-hidden rounded-t-3xl">
              <img src={selected.image} alt={selected.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #1b2d42, transparent)" }} />
              <div className="absolute bottom-4 left-6">
                <p className="text-xs opacity-60 flex items-center gap-1"><MapPin size={12} />{selected.country}</p>
                <h2 className="text-2xl font-bold">{selected.name}</h2>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {!isUnlocked ? (
                /* LOCKED STATE */
                <div className="text-center">
                  <div
                    className="mb-6 rounded-2xl p-6"
                    style={{ backgroundColor: "#0d1b2a88", border: "1px solid #c9a84c33" }}
                  >
                    <Globe size={40} className="mx-auto mb-3" style={{ color: "#c9a84c" }} />
                    <h3 className="mb-2 text-xl font-bold">Unlock This Experience</h3>
                    <p className="mb-1 opacity-70 text-sm">What you'll get:</p>
                    <ul className="mb-4 space-y-1 text-sm opacity-80">
                      <li>🎥 Exclusive local interview video</li>
                      <li>📬 Physical postcard delivered to your door</li>
                      <li>📖 In-depth story of the landmark</li>
                      <li>💚 Direct donation to local conservation</li>
                    </ul>
                    <div className="mb-4 text-3xl font-bold" style={{ color: "#c9a84c" }}>€9.99</div>
                    <button
                      onClick={handleDonate}
                      disabled={paying}
                      className="flex w-full items-center justify-center gap-2 rounded-full py-4 text-base font-bold transition-opacity hover:opacity-80 disabled:opacity-60"
                      style={{ backgroundColor: "#c9a84c", color: "#0d1b2a" }}
                    >
                      {paying ? (
                        <>
                          <Loader2 size={18} className="animate-spin" /> Processing Donation...
                        </>
                      ) : (
                        <>
                          <Heart size={18} /> Donate & Unlock Experience
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                /* UNLOCKED STATE */
                <div className="space-y-6">
                  {/* Video placeholder */}
                  <div>
                    <h3 className="mb-3 font-bold" style={{ color: "#c9a84c" }}>Local Interview</h3>
                    <div
                      className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl"
                      style={{
                        backgroundImage: `url(${selected.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      <div className="absolute inset-0" style={{ backgroundColor: "#0d1b2a88" }} />
                      <button
                        className="relative flex h-16 w-16 items-center justify-center rounded-full transition-transform hover:scale-110"
                        style={{ backgroundColor: "#c9a84c" }}
                      >
                        <Play size={24} fill="#0d1b2a" style={{ color: "#0d1b2a" }} />
                      </button>
                    </div>
                  </div>

                  {/* Postcard */}
                  <div
                    className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl p-4 sm:p-5"
                    style={{ backgroundColor: "#0d1b2a88", border: "1px solid #c9a84c44" }}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Mail size={18} style={{ color: "#c9a84c" }} />
                        <span className="font-bold">Claim Your Physical Postcard</span>
                      </div>
                      <p className="text-sm opacity-70">A lasting memory, delivered to your door.</p>
                    </div>
                    <button
                      onClick={handleOrder}
                      className="w-full sm:w-auto sm:ml-4 shrink-0 rounded-full px-5 py-3 sm:py-2 text-sm font-bold transition-opacity hover:opacity-80"
                      style={{ backgroundColor: "#c9a84c", color: "#0d1b2a" }}
                    >
                      Order Now
                    </button>
                  </div>

                  {/* Story */}
                  <div>
                    <h3 className="mb-3 font-bold text-lg" style={{ color: "#c9a84c" }}>
                      The Story of {selected.name}
                    </h3>
                    {selected.story.split("\n\n").map((para, i) => (
                      <p key={i} className="mb-3 leading-relaxed opacity-80 text-sm">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Footer */}
                  <div
                    className="rounded-2xl p-4 text-center text-sm"
                    style={{ backgroundColor: "#c9a84c22", border: "1px solid #c9a84c44" }}
                  >
                    <Heart size={16} className="mx-auto mb-1" style={{ color: "#c9a84c" }} />
                    Thank you for your donation. Your contribution supports local conservation efforts.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-auto z-50 flex items-center gap-3 rounded-2xl px-5 py-4 shadow-xl"
          style={{ backgroundColor: "#1b2d42", border: "1px solid #c9a84c" }}
        >
          <Mail size={20} style={{ color: "#c9a84c" }} />
          <div>
            <p className="font-bold text-sm">Postcard Ordered!</p>
            <p className="text-xs opacity-70">We'll send it to you within 5–7 days.</p>
          </div>
        </div>
      )}

      {/* PAGE FOOTER */}
      <footer className="border-t px-6 py-8 text-center text-sm opacity-50" style={{ borderColor: "#c9a84c22" }}>
        © {new Date().getFullYear()} RemoteTravel.ie · Experience the World, Support the Local.
      </footer>
    </div>
  );
}
