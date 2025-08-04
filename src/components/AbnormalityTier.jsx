const abnormalities = [
  { name: 'Punishing Bird', tier: 'Zayin' },
  { name: 'One Sin and Hundreds of Good Deeds', tier: 'Zayin' },
  { name: 'Spider Bud', tier: 'Teth' },
  { name: 'Scarecrow Searching for Wisdom', tier: 'Teth' },
  { name: 'The Snow Queen', tier: 'HE' },
  { name: 'Red Shoes', tier: 'HE' },
  { name: 'King of Greed', tier: 'WAW' },
  { name: 'Big Bird', tier: 'WAW' },
  { name: 'WhiteNight', tier: 'ALEPH' },
  { name: 'Apocalypse Bird', tier: 'ALEPH' },
];

const tierColor = {
  Zayin: 'text-green-400',
  Teth: 'text-blue-400',
  HE: 'text-yellow-400',
  WAW: 'text-orange-400',
  ALEPH: 'text-red-500',
};

const AbnormalityTier = () => {
  return (
    <section id="abnormalities" className="py-20 px-6 bg-[#1a1a1a] text-white">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-[#e63946] mb-4 tracking-wide">
          Abnormality Classification
        </h2>
        <p className="text-gray-300 text-sm max-w-xl mx-auto">
          Below are some documented Abnormalities currently contained in our facility. Each is categorized by its assigned energy-grade tier.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {abnormalities.map((ab, i) => (
          <div
            key={i}
            className="border border-gray-700 bg-[#121212] rounded-xl p-6 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{ab.name}</h3>
            <p className={`${tierColor[ab.tier]} font-bold`}>Tier: {ab.tier}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AbnormalityTier;
