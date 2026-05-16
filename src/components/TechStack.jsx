export default function TechStack() {
  const skills = [
    { name: 'Computer Vision', border: 'border-primary/40', glow: 'hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]', text: 'text-primary' },
    { name: 'OpenCV', border: 'border-secondary/40', glow: 'hover:shadow-[0_0_20px_rgba(14,165,233,0.4)]', text: 'text-secondary' },
    { name: 'Python', border: 'border-yellow-500/40', glow: 'hover:shadow-[0_0_20px_rgba(234,179,8,0.4)]', text: 'text-yellow-500' },
    { name: 'Image Processing', border: 'border-purple-500/40', glow: 'hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]', text: 'text-purple-400' },
    { name: 'Machine Learning', border: 'border-danger/40', glow: 'hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]', text: 'text-danger' },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center relative z-10">
      <h2 className="text-3xl font-bold mb-10 text-white">Core Technologies</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, idx) => (
          <div 
            key={idx}
            className={`glass-panel px-6 py-3 rounded-full text-sm font-semibold border transition-all duration-300 hover:-translate-y-1 ${skill.border} ${skill.glow} ${skill.text} bg-slate-900/50 cursor-default`}
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            {skill.name}
          </div>
        ))}
      </div>
    </section>
  );
}
