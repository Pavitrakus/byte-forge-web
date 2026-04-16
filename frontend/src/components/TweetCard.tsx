import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Repeat2, Heart, BarChart2, Share, MoreHorizontal } from 'lucide-react';
import TiltCard from './TiltCard';

export default function TweetCard() {
  const [expanded, setExpanded] = useState(false);

  const VerifiedBadge = () => (
    <svg viewBox="0 0 24 24" aria-label="Verified account" className="w-[1.2em] h-[1.2em] ml-1 fill-[#00FF41]">
      <g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.918-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.337 2.25c-.416-.165-.866-.25-1.336-.25-2.21 0-3.918 1.792-3.918 4 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.46.74 2.76 1.868 3.49-.06.31-.09.63-.09.95 0 2.22 1.79 4 4 4 .43 0 .84-.07 1.22-.21 1.12 1.31 2.8 2.15 4.68 2.15s3.56-.84 4.68-2.15c.38.14.79.21 1.22.21 2.21 0 4-1.78 4-4 0-.32-.03-.64-.09-.95 1.128-.73 1.868-2.03 1.868-3.49zm-10.46 3.86L7.6 12.11l1.3-1.4 2.89 2.68 5.61-6.19 1.4 1.3-7.24 8.01c-.18.2-.44.31-.72.31h-.04c-.26 0-.52-.1-.7-.28z"></path></g>
    </svg>
  );

  const content = (
    <>
      <p className="mb-4">
        ByteForge was never supposed to be an organization.
      </p>
      <p className="mb-4">
        It was supposed to be a feeling — the specific kind of quiet electricity you get when you're sitting next to someone who's building something they genuinely believe in, and you realize, without saying anything, that you're not alone.
      </p>
      <p className="mb-4">
        I started ByteForge because I grew up in a city where that feeling was hard to find. Kanpur is not San Francisco. It is not Bangalore. It does not have the density of ambition that makes you feel like the world is being remade around you. But I believed — and still believe — that the people here are just as capable, just as restless, just as hungry to build something that matters. They just needed a place to gather.
      </p>
      <p className="mb-4">
        That is what ByteForge is. A place to gather.
      </p>
      <p className="mb-4">
        Not in the corporate sense. Not a club with membership cards and bureaucracy and a logo on a hoodie. More like a hacker house, in spirit — a space where the door is always open, where a conversation at midnight is just as valid as a workshop at noon, where someone's half-finished side project is treated with the same respect as a shipped product. A space where the question "what are you building?" is the only introduction that matters.
      </p>
      <p className="mb-4">
        We hold events. We hold gatherings. We hold the kind of late-night sessions where the whiteboards fill up and nobody wants to go home. But the events are not ByteForge. The events are just the moments when the feeling becomes visible.
      </p>
      <p className="mb-4">
        ByteForge is, at its core, a bet — on the students who are shipping code at 2 AM, on the builders who don't have institutional backing but have something more valuable: a genuine obsession with making things real. We exist because talent is evenly distributed and opportunity is not, and we think that is a problem worth solving, one gathering at a time.
      </p>
      <p className="mb-4">
        I have met people through ByteForge who have changed the way I think. I have watched students walk into a room uncertain of themselves and walk out with a co-founder, a project, a direction. I have seen the quiet pride of someone who has never called themselves a builder finally start to. That is not something I take lightly.
      </p>
      <p className="mb-4">
        If you are reading this and you feel that pull — toward building, toward community, toward making something from nothing — then ByteForge is already yours. You do not need to apply. You do not need a résumé or a portfolio or a perfect idea. You just need to show up.
      </p>
      <p className="mb-4">
        We will be here.
      </p>
      <p className="mt-8">
        With gratitude and restless optimism,<br />
        Pavitra<br />
        Founder, ByteForge
      </p>
    </>
  );

  return (
    <section className="relative z-10 py-24 px-6 lg:px-16 flex justify-center border-b border-primary/5">
      <TiltCard className="max-w-[1000px] w-full" glow>
        <div className="bg-black border border-[#2f3336] p-6 md:p-10 group hoverable cursor-default overflow-hidden relative rounded-3xl shadow-2xl lowercase">
          
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-[#333]">
                <img src="/pavitra.png" alt="Pavitra Kushwaha" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center leading-tight">
                <div className="flex items-center">
                  <span className="font-bold text-white text-xl hover:underline cursor-pointer">Pavitra Kushwaha</span>
                  <VerifiedBadge />
                </div>
                <span className="text-[#00FF41] text-lg hover:underline cursor-pointer mt-0.5">@Pavitra_Kushwah</span>
              </div>
            </div>
            <button className="text-[#71767b] hover:text-[#00FF41] transition-colors p-2 hover:bg-[#00FF41]/10 rounded-full -mt-1 -mr-2">
              <MoreHorizontal size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="text-[#e7e9ea] text-xl md:text-2xl leading-relaxed break-words mt-8">
            <AnimatePresence initial={false}>
              <motion.div
                key="content"
                initial="collapsed"
                animate={expanded ? 'expanded' : 'collapsed'}
                variants={{
                  collapsed: { height: '180px', overflow: 'hidden' },
                  expanded: { height: 'auto', overflow: 'visible' }
                }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {content}
                
                {!expanded && (
                  <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />
                )}
              </motion.div>
            </AnimatePresence>

            {!expanded && (
              <button 
                onClick={() => setExpanded(true)}
                className="mt-2 text-[#00FF41] hover:underline hoverable font-normal bg-transparent border-none p-0 cursor-pointer text-xl italic"
              >
                show more
              </button>
            )}
            {expanded && (
              <button 
                onClick={() => setExpanded(false)}
                className="mt-4 text-[#00FF41] hover:underline hoverable font-normal bg-transparent border-none p-0 cursor-pointer text-xl italic"
              >
                show less
              </button>
            )}
          </div>
          
          {/* Metadata */}
          <div className="mt-8 py-5 border-y border-[#2f3336] flex gap-2.5 text-[#71767b] text-lg items-center">
            <span className="hover:underline cursor-pointer">9:41 AM</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Oct 23, 2024</span>
            <span>·</span>
            <span className="text-white font-bold ml-1">1.2M</span>
            <span>Views</span>
          </div>

          {/* Actions */}
          <div className="mt-3 pt-3 flex justify-between text-[#71767b] max-w-lg pb-2">
            <button className="flex items-center gap-3 hover:text-[#00FF41] group transition-colors">
              <div className="p-2 rounded-full group-hover:bg-[#00FF41]/10 transition-colors">
                <MessageCircle size={24} />
              </div>
              <span className="text-lg">42</span>
            </button>
            <button className="flex items-center gap-3 hover:text-[#00FF41] group transition-colors">
              <div className="p-2 rounded-full group-hover:bg-[#00FF41]/10 transition-colors">
                <Repeat2 size={24} />
              </div>
              <span className="text-lg">128</span>
            </button>
            <button className="flex items-center gap-3 hover:text-[#00FF41] group transition-colors">
              <div className="p-2 rounded-full group-hover:bg-[#00FF41]/10 transition-colors">
                <Heart size={24} />
              </div>
              <span className="text-lg">1,024</span>
            </button>
            <button className="flex items-center gap-3 hover:text-[#00FF41] group transition-colors">
              <div className="p-2 rounded-full group-hover:bg-[#00FF41]/10 transition-colors">
                <BarChart2 size={24} />
              </div>
            </button>
            <button className="flex items-center gap-3 hover:text-[#00FF41] group transition-colors">
              <div className="p-2 rounded-full group-hover:bg-[#00FF41]/10 transition-colors">
                <Share size={24} />
              </div>
            </button>
          </div>
        </div>
      </TiltCard>
    </section>
  );
}
