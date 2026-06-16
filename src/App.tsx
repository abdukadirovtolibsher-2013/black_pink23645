import { motion } from 'motion/react';
import { membersData, discography, futureInfo } from './data';
import { Music, Calendar, Heart, MapPin, Stars, Star, Crown, Disc } from 'lucide-react';
import { useState } from 'react';
import { Member } from './types';

function MemberCard({ member }: { member: Member }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="group perspective mx-auto w-full max-w-sm cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div 
        className="relative h-[500px] w-full preserve-3d transition-all duration-700"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden bg-[#0c0c0c] border border-gray-800 flex flex-col items-center justify-center p-6 relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1a1113] via-[#f7a8b8] to-[#1a1113]"></div>
          
          <h2 className="text-4xl font-bold font-sans tracking-[0.2em] text-white mb-2 uppercase">{member.name}</h2>
          <p className="text-[#f7a8b8] font-bold text-[10px] tracking-widest mb-8 uppercase">{member.role}</p>

          <div className="w-48 h-48 rounded-full overflow-hidden border border-gray-800 mb-6 relative">
            <div className="absolute inset-0 bg-black/50 mix-blend-overlay z-10"></div>
             {/* Using a solid abstract gradient placeholder instead of image to make it fast and stylish without layout shifts */}
             <div className="w-full h-full bg-gradient-to-br from-[#1a1113] to-[#0a0a0a] flex items-center justify-center">
                 <Crown className="w-16 h-16 text-[#f7a8b8] opacity-30" />
             </div>
          </div>
          
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <MapPin className="w-4 h-4" />
            <span className="text-xs uppercase tracking-widest">{member.birthPlace}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500">
            <Calendar className="w-4 h-4" />
            <span className="text-xs uppercase tracking-widest">{member.birthDate}</span>
          </div>

          <div className="mt-10 text-gray-600 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 transition-colors group-hover:text-[#f7a8b8]">
             Flip Card <Stars className="w-3 h-3" />
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#0c0c0c] border border-gray-800 p-8 flex flex-col justify-start overflow-y-auto custom-scrollbar">
           <h3 className="text-xl font-light text-[#f7a8b8] mb-6 text-center uppercase tracking-[0.2em]">{member.fullName}</h3>
           
           <div className="space-y-6">
              <div className="bg-[#151515] p-5 border border-gray-800">
                <h4 className="flex items-center text-[#f7a8b8] text-[10px] font-bold uppercase tracking-widest mb-3">
                  Favorites
                </h4>
                <div className="flex flex-wrap gap-2">
                  {member.likes.map((like, i) => (
                    <span key={i} className="px-2 py-1 bg-gray-800 text-gray-300 text-[10px] uppercase tracking-wider">
                      {like}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-white text-[10px] font-bold uppercase tracking-widest mb-3 border-b border-gray-800 pb-2">
                  Solo Discography
                </h4>
                <div className="flex items-center gap-4 bg-[#151515] px-4 py-2 border border-gray-800 mb-4">
                   <Music className="w-4 h-4 text-gray-600" />
                   <span className="text-[10px] text-gray-500 uppercase tracking-widest flex-1">Total Tracks</span>
                   <span className="text-[#f7a8b8] font-bold">{member.soloSongs.length}</span>
                </div>
                <ul className="space-y-3">
                  {member.soloSongs.map((song, i) => (
                    <li key={i} className="flex items-center gap-4 group">
                       <div className="w-8 h-8 bg-[#151515] flex items-center justify-center text-gray-500 font-bold text-xs border border-gray-800 group-hover:border-[#f7a8b8] group-hover:text-[#f7a8b8] transition-colors">
                          {i + 1}
                       </div>
                       <div>
                         <p className="text-sm font-bold text-gray-200">{song}</p>
                       </div>
                    </li>
                  ))}
                </ul>
              </div>
           </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 font-sans selection:bg-[#f7a8b8] selection:text-black pb-20">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 1.5 }}
        className="relative h-[80vh] flex flex-col items-center justify-center overflow-hidden border-b border-gray-800 bg-[#0c0c0c]"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1113]/40 to-[#0a0a0a] z-0"></div>
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="z-10 text-center"
        >
          <h1 className="text-7xl md:text-9xl font-black tracking-[0.2em] mb-4 text-[#f7a8b8] uppercase">
            Blackpink
          </h1>
          <p className="text-[10px] md:text-xs text-gray-500 font-bold tracking-widest uppercase mt-4">The World's Biggest Girl Group &middot; In Your Area</p>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 z-10 opacity-50"
        >
          <div className="w-[1px] h-20 bg-gradient-to-b from-gray-500 to-transparent mx-auto"></div>
        </motion.div>
      </motion.div>

      {/* Members Section */}
      <div className="max-w-7xl mx-auto px-6 py-24 z-10 relative bg-[#0a0a0a]">
        <div className="text-center mb-16 px-4">
          <p className="text-[10px] uppercase tracking-widest text-[#f7a8b8] font-bold mb-2">Select Member</p>
          <h2 className="text-4xl font-bold uppercase tracking-widest text-white">
             Guruh A'zolari
          </h2>
          <p className="text-gray-500 text-[10px] uppercase tracking-widest mt-4">Har bir a'zoning hayoti va qiziqishlari bilan tanishing</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {membersData.map((member, i) => (
            <motion.div 
               key={member.id}
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <MemberCard member={member} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Discography Timeline */}
      <div className="bg-[#0f0f0f] py-24 border-y border-gray-800">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
             <p className="text-[10px] uppercase tracking-widest text-[#f7a8b8] font-bold mb-2">Discography History</p>
             <h2 className="text-4xl font-bold uppercase tracking-widest text-white flex items-center justify-center gap-3">
               Musiqiy Tarixi
             </h2>
          </div>

          <div className="space-y-12">
            {discography.map((item, index) => (
              <motion.div 
                key={item.year}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className="relative pl-8 md:pl-0"
              >
                <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-[1px] bg-gray-800 -translate-x-[0.5px]"></div>
                <div className={`md:flex items-center justify-between w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  <div className="absolute left-0 md:left-1/2 w-3 h-3 bg-[#f7a8b8] -translate-x-[5.5px] mt-2 md:mt-0 z-10 hidden md:block"></div>
                  
                  <div className="mb-2 md:mb-0 md:w-[45%] md:px-8">
                     <span className={`block text-[10px] text-[#f7a8b8] uppercase tracking-widest font-bold mb-1 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>Yil</span>
                     <h3 className={`text-5xl font-light text-white ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                       {item.year}
                     </h3>
                  </div>

                  <div className={`md:w-[45%] md:px-8 bg-[#151515] p-6 border border-gray-800 transition-colors hover:border-gray-600 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                     <ul className="space-y-4">
                       {item.songs.map((song, i) => (
                         <li key={i} className="text-gray-300 font-bold hover:text-[#f7a8b8] transition-colors text-sm uppercase tracking-wider">
                           {song}
                         </li>
                       ))}
                     </ul>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Future Info Section */}
      <div className="relative max-w-4xl mx-auto px-6 py-32 z-10 flex flex-col items-center">
        <p className="text-[10px] uppercase tracking-widest text-[#f7a8b8] font-bold mb-4">Contract Update</p>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#151515] p-10 md:p-14 border border-gray-800 text-center w-full shadow-2xl relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#f7a8b8] to-transparent opacity-20"></div>

            <h2 className="text-3xl font-light uppercase tracking-widest mb-8 text-white">Blinklar uchun kelajak</h2>
            
            <div className="text-gray-400 text-sm leading-10 whitespace-pre-line text-left md:text-center mx-auto space-y-4 max-w-2xl font-serif">
               {futureInfo}
            </div>

            <div className="mt-12 flex justify-center">
               <div className="px-6 py-3 bg-[#1a1a1a] border border-gray-800 text-[#f7a8b8] font-bold tracking-widest text-[10px] uppercase">
                 Once a Blink, Always a Blink
               </div>
            </div>
        </motion.div>
      </div>
    </div>
  );
}
